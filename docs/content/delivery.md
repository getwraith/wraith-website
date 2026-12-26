# Channels and delivery

Channels are durable destinations for a job's selected results. Configure them
under **Delivery** in the web app or through the agent tools
(`create_channel`, `update_channel`, `test_channel`, `list_channels`,
`list_deliveries`, `retry_delivery`, `rotate_channel_secret`,
`delete_channel`).

![Wraith delivery page with channel health, signed webhook configuration and delivery log](./img/readme-wraith-delivery.webp)

## Channel types

| Type | Best for | Response format |
|---|---|---|
| **Webhook** | Your own service, automation or archive | JSON `POST` signed with HMAC-SHA256 |
| **Slack** | A Slack channel via an incoming webhook | Slack blocks; first 10 items per digest |
| **Discord** | A Discord channel via an incoming webhook | Discord embeds; first 10 items per digest |

Wraith delivers only to HTTP(S) endpoints (generic signed webhooks, Slack
incoming webhooks and Discord webhooks). There is no email/SMTP channel: use a
webhook to your own relay or automation if you need mail, chat, enrichment or
formatting. Wraith only collects and delivers the fields shown below; any AI
analysis is your downstream system's job.

Every channel has a delivery mode:

- **Digest** (default) — sends one batched message per run. Fast, easy to read
  and strongly recommended for Slack/Discord and most webhooks.
- **Per item** — sends one request per selected result. Useful when a consumer
  expects one record per request.

Disabled channels are skipped cleanly: the delivery log records `skipped` and
no request is made. Re-enable the channel and retry the delivery when ready.

## Safe setup

- **HTTPS only.** Plain HTTP is rejected except for explicitly allowed local
  development (`WRAITH_ALLOW_PRIVATE_WEBHOOKS=1`, which also allows loopback and
  private addresses). By default loopback, private, link-local and credentialed
  URLs are rejected to reduce SSRF/exfiltration risk.
- **Encrypted at rest.** Destination URLs and webhook signing secrets are
  encrypted with the instance secret. The UI and MCP list responses only expose
  a masked URL (`https://host/…tail`) and `has_signing_secret`; the raw URL is
  never returned.
- **Per-channel signing secret with overlap rotation.** Generic webhook
  channels receive a `whsec_…` secret shown once at creation. Rotating with
  `rotate_channel_secret` (or the UI) accepts `overlap_hours` (default 24) so
  the previous key keeps verifying while receivers roll over; the sender also
  includes `X-Wraith-Signature-Previous` during the overlap. Rotating again
  inside an active overlap requires `force=true`. Optional `expires_days`
  sets a signing-secret expiry; Wraith emits a workspace audit reminder when
  it is within seven days of expiring, and the UI flags expired/expiring keys.
- **Custom headers and body templates.** Generic webhooks can add up to 20
  custom headers (encrypted at rest, listed by name only, reserved signing
  headers rejected) and an optional sandboxed Jinja body template. Templates
  receive the event payload (`event`, `items`, `job`, `payload`, …).
- **Digest schedules, batching and rate limits.** Channels accept an optional
  UTC digest window (`digest_window_start`/`digest_window_end` in minutes),
  `batch_window_minutes` to coalesce digest items across runs into one message,
  and `rate_limit_per_minute`; deferred attempts are retried without consuming
  the channel's budget.
- **Test before wiring.** `Test` sends a signed `job.test` payload and records
  the latest test result and error on the channel without touching job runs.

## Webhook payloads

Generic webhook job payloads look like:

```json
{
  "event": "job.items",
  "source": "wraith",
  "job": {"id": 19, "name": "Turtle families"},
  "run_id": 133,
  "delivery_id": "job:19:run:133:channel:2:…",
  "items": [
    {
      "url": "https://example.com/item",
      "title": "Item title",
      "published": null,
      "content": "First 700 characters of content",
      "source": "Source name",
      "fields": {"custom_field": "value"}
    }
  ]
}
```

Request headers:

| Header | Meaning |
|---|---|
| `Content-Type: application/json` | UTF-8 JSON body |
| `User-Agent: Wraith-Delivery/1.0` | Stable client identifier |
| `X-Wraith-Delivery` | Idempotency key, stable across retries for the same delivery |
| `X-Wraith-Event` | `job.items`, `job.test`, etc. |
| `X-Wraith-Timestamp` | Unix seconds used in the signature |
| `X-Wraith-Signature` | `t=<timestamp>,v1=<hex hmac-sha256>` |
| `X-Wraith-Signature-Previous` | Same format with the previous key while a rotation overlap window is active |

The signature is computed over `timestamp + "." + raw_request_body` with the
channel's signing secret (the raw bytes, before JSON parsing). Verify it before
trusting a payload, reject timestamps older than a few minutes, and dedupe on
`X-Wraith-Delivery`:

```python
import hashlib, hmac, time

def verify(secret: str, headers: dict, body: bytes, tolerance: int = 300) -> bool:
    ts = headers.get("X-Wraith-Timestamp", "")
    signature = headers.get("X-Wraith-Signature", "")
    if not ts.isdigit() or abs(int(time.time()) - int(ts)) > tolerance:
        return False
    expected = f"t={ts},v1=" + hmac.new(
        secret.encode(), ts.encode() + b"." + body, hashlib.sha256
    ).hexdigest()
    return hmac.compare_digest(expected, signature)
```

## Delivery reliability and speed

- **Durable retries.** Failed attempts are retried with backoff by the
  delivery service. Each attempt updates the same delivery record with an
  incremented `attempts` count, HTTP status, duration, payload size and a
  sanitized error (credentials are masked).
- **Idempotent receivers.** Keep `X-Wraith-Delivery` and ignore duplicates.
  Retries and manual **Retry** reuse the delivery key.
- **Fast by default.** Digest mode sends one request per run. HTTP keep-alive,
  short timeouts and a couple of fast in-attempt retries handle transient
  hiccups; slower failures are retried asynchronously.
- **Health at a glance.** Each channel shows its last delivery/test status,
  last success/failure time and last error. The delivery log shows channel and
  job names, attempts, bytes transferred, duration and per-row **Retry** for
  failed or skipped job deliveries. Search, filter by status and date range,
  and export the filtered delivery log as CSV or JSON
  (`GET /api/v1/deliveries/export`).
- **No enrichment.** Payloads contain collected titles, URLs, content, source
  names and custom fields only. Wraith does not add AI summaries, categories,
  tags or relevance scores; do that after you receive or export the data.
- **Payload caps.** Content is capped at 700 characters per item and Slack/
  Discord digests show the first 10 items plus a “more in Wraith” summary. Use
  a generic webhook for full item payloads including all custom fields.

## What people usually connect

- **Slack or Discord** for human-readable alerts and review.
- **A signed webhook** to your own API, n8n/Zapier/Make, a data lake or a
  spreadsheet automation. Verify `X-Wraith-Signature` and dedupe with
  `X-Wraith-Delivery`.
- **Reuse or move channels.** Duplicate a channel to get an independent copy
  with a fresh signing secret, or transfer an unattached channel to another
  workspace from its Delivery card (permissions in the target workspace are
  checked).
- **One channel per audience** (for example `#ops-alerts`, `#data-review`, or a
  per-customer webhook) and attach it to the jobs that should feed it.
- **Outbound network path.** Channels use the instance's configured outbound
  egress settings (Tor by default for online instances). Hosted deployments can
  set `WRAITH_ALLOW_PRIVATE_WEBHOOKS=1` only when delivering to a trusted
  internal/local receiver intentionally.
