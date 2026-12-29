# Agent reference

This page is the compact working reference for LLM/agent clients connected to
Wraith over MCP. It lists the tool contract, the canonical build sequence,
recipe and workflow schemas, and safety rules. For connection setup see
[MCP](mcp.md); for entity relations see [Entities](entities.md); for field
naming see [Extracting fields](extracting-fields.md).

## What the agent can see

- Tools pass through the full API payloads, including raw page text, HTML, DOM
  outlines, item titles, content, field values, source samples and workflow
  preview samples.
- Never fetch targets by any means other than `fetch_page` / `browser_render`.
  Egress is anonymised and fails closed by policy.
- Still avoid asking an operator to paste credentials into chat; use Settings,
  the companion CLI or environment variables for secrets.
- Speak to the operator in product terms only: sources, jobs, runs, items,
  channels, delivery, samples, workflows. Do not mention internal
  infrastructure, environment variables, queue engines, routes or tool names in
  user-facing summaries.
- Deleting sources/jobs is destructive and irreversible: call `delete_source` or
  `delete_job` only when the operator explicitly asks.
- Workflow edits create versions; do not run a whole job just to fix a delivery
  channel.

## Guidance resources, prompts and capabilities

Read these MCP resources before building (the server instructions point to them):
`wraith://guide/canonical-flow`, `wraith://guide/recipes`,
`wraith://guide/transforms`, `wraith://guide/workflows`,
`wraith://guide/formats`, `wraith://guide/egress`,
`wraith://guide/delivery`, `wraith://capabilities`, and
`wraith://examples/*` (http recipe, JSON recipe, feed/files recipe, workflow,
TeX-comment `extract_lines` configuration).

`wraith_capabilities()` returns the same capability schema as structured data:
extractors, transforms (including `extract_lines` option schema), workflow step
types, supported file formats, archive/file limits, egress modes, examples,
resource URIs and prompt names.

Prompts for client UIs that support them: `build_scraper`, `fix_recipe`,
`review_workflow`, `troubleshoot_run`.

## Canonical build sequence

1. `wraith_overview()` — check current source/job/delivery counts.
2. `list_sources()`, `list_jobs()` as needed — avoid duplicate names.
3. `fetch_page(url)` first; if the result is thin/empty or the site is a JS app,
   try `browser_render(url, wait_ms=1500)`.
4. `analyze_page(url)` — get candidate selectors/field names and a draft recipe;
   rename fields deliberately. Use `inspect_dom(url, selector)` to verify a
   selector's matches without mutating anything.
5. `validate_recipe(recipe)` then `probe_recipe(url, recipe, engine)` — test
   extraction and get sample items without creating a source or revision.
   Validation responses include `normalized_recipe`, `errors`, lint `warnings`
   and structured `suggestions` (`code`, `severity`, `message`, `field`,
   `docs_resource`, optional `example`), available extractors/transforms,
   examples and `docs_resource`.
6. Before creating a source, confirm the operator's access mode for that source
   (`tor`, `proxies`, or `direct`) unless they already stated it in their
   request; ask one concise question per source and never assume silently.
   Then `create_source(name, base_url, recipe, engine="http"|"browser",
   egress_mode=...)`.
7. `refresh_sample(source_id)` — require a sane non-zero count; if zero, inspect
   the DOM outline/selector counts, update the recipe and retry.
8. `validate_workflow(workflow)` then `preview_workflow(workflow, [source_id])` —
   check per-step `in`/`out`, duplicates, warnings, sample timestamps and final count.
   Validation returns `normalized_workflow`, lint `warnings`/`suggestions` and
   available step types. Previews add `sample_state`, `sample_stale_sources`,
   missing sample-field suggestions and `next_steps`; refresh stale samples first.
   Mutation/preview tools return `next_steps` and `sample_state` hints; source
   list/get responses include per-source `sample_state`.
9. `create_job(name, source_ids=[...], workflow=workflow, ...)`.
10. `run_job(job_id, wait=true, timeout=120)` (or poll `list_runs(job_id=...)` /
    `get_run(run_id)` / `wait_for_run(run_id)`) until status is `success`,
    `partial`, `error` or `cancelled`. `get_run` and `list_job_results` return
    the selected results with full field values; `export_job_results` returns CSV/JSON.
11. `list_items(source_id=...)` to inspect stored items, field values and schema.
12. Only if requested: `create_channel(...)` (webhook, Slack, Discord, SFTP,
    local folder on the attached delivery volume, or Apprise; generic webhooks
    return a one-time `signing_secret`), `test_channel(channel_id)`, attach channels to
    jobs, then check `queue_status()` / `list_deliveries()`. `update_channel`,
    `rotate_channel_secret` and `delete_channel` are available for management;
    `delete_channel` is destructive and needs an explicit request.
    `retry_delivery(delivery_id)` requeues a failed or skipped job delivery.

A successful setup ends with a source whose sample extracts the intended
fields, a previewed workflow and a job whose latest run is `success` (or
`partial` only when the warning is understood).

## MCP tools (38)

| Tool | Arguments | Returns / notes |
|---|---|---|
| `wraith_overview` | none | source/job counts, pending/sent delivery, capability version, hint |
| `wraith_capabilities` | none | extractors, transforms/`extract_lines` schema, workflow steps, formats, limits, egress modes, examples and resource URIs |
| `list_sources` | none | sources with recipes, engines, schedules, status and `sample_state` freshness |
| `get_source` | `source_id` | source, revisions, latest sample with full item values and `sample_state` |
| `fetch_page` | `url`, `include_html=false`, `max_chars=8000`, `egress_mode="tor"` | anonymous HTTP fetch with text, HTML (optional), links, DOM outline and counts |
| `browser_render` | `url`, `wait_ms=1500`, `include_html=false`, `max_chars=8000`, `egress_mode="tor"` | stealth-browser render with text, DOM outline, consent/settle handling; pass `include_html=true` only when raw HTML is needed |
| `analyze_page` | `url`, `egress_mode="tor"` | analysis payload with candidate selectors, field names, notes and draft recipe |
| `probe_recipe` | `url`, `recipe`, `engine="http"`, `egress_mode="tor"` | run a recipe without saving; returns count, route, warnings and sample items |
| `inspect_dom` | `url`, `selector`, `render=false`, `wait_ms=1500`, `egress_mode="tor"` | matching DOM elements (tag, classes, id, text, HTML) |
| `validate_recipe` | `recipe` (YAML or JSON string) | `{ok, errors, normalized_recipe, recipe, warnings, suggestions, available_extractors, available_transforms, examples, docs_resource}` |
| `create_source` | `name`, `base_url`, `recipe`, `engine="http"`, `egress_mode` (required: `tor`, `proxies` or `direct`), `proxy_selector=""` (optional provider/tag/country/ASN/name filter for proxies), `interval_minutes=0`, `enabled=true` | created source; ask the operator for per-source access mode first if not stated in their request |
| `update_source` | `source_id` + optional names/recipe/engine/schedule/proxy_selector | revision created when recipe changes |
| `delete_source` | `source_id` | destructive; explicit operator request only |
| `refresh_sample` | `source_id` | runs source once, stores a sample up to 50 items; returns count/items; `extract.max_items` caps at 200 for HTML/browser and 500 for JSON/sitemap |
| `validate_workflow` | `workflow` | `{ok, errors, normalized_workflow, warnings, suggestions, available_step_types, examples, docs_resource}` |
| `preview_workflow` | `workflow`, `source_ids`, `inputs={}`, `sample_limit=100` | per-step counts/samples, final items metadata, warnings/suggestions, `sample_state`, `sample_stale_sources` and `next_steps`; evaluates full sample content and warns when `sample_limit` truncates sampled items |
| `list_jobs` | none | jobs with sources/channels/latest run |
| `get_job` | `job_id` | job, revisions, runs |
| `create_job` | `name`, `source_ids`, `workflow`, `description`, `channel_ids`, `dispatch_mode`, `proxy_session="rotate"` (`rotate` per request or `sticky` one proxy per job run), `interval_minutes`, `enabled` | created job |
| `update_job` | `job_id` + optional fields including `proxy_session` | revision created when workflow changes |
| `delete_job` | `job_id` | destructive; explicit operator request only |
| `preview_job` | `job_id`, `workflow=""`, `inputs={}` | preview against job source samples with freshness/timestamps, truncation warnings, stale sample source IDs, missing-field suggestions and `next_steps` |
| `run_job` | `job_id`, `wait=false`, `timeout=120`, `reprocess_existing=true`, `proxy_session=None` (optional per-run `rotate`/`sticky` override) | queues a manual run; default evaluates all current job items including already-stored ones; with `wait=true` correlates the result to this request and polls until success/partial/error/cancelled (or returns `timed_out=true`); otherwise poll `list_runs`/`get_run` |
| `wait_for_run` | `run_id`, `timeout=120` | poll a run until success/partial/error/cancelled; on timeout returns the last observed run with `timed_out=true` |
| `list_runs` | optional `job_id`, `source_id`, `limit=20` | run summaries |
| `get_run` | `run_id` | run details, per-source outcomes, step stats, `egress_metrics` (requests, block/challenge rates, status counts) and workflow-selected items |
| `list_job_results` | `job_id`, `limit=50` | latest run's selected results with full field values |
| `export_job_results` | `job_id`, `format="csv"` | latest run's selected results as CSV or JSON text in `content` (`{job_id, run_id, format, content}`) |
| `list_items` | optional `job_id`, `source_id`, `limit=50` | stored items with titles, content, URLs and field values |
| `list_channels` | none | delivery channels with masked destinations, signing-secret flag, job count and last delivery/test health |
| `create_channel` | `name`, `url`, `type="webhook"` (`webhook`, `slack`, `discord`, `sftp`, `local` or `apprise`), `mode="digest"`, `enabled=true` | creates a validated destination; webhook/Slack/Discord use HTTPS, SFTP uses `sftp://user[:password]@host[:port]/dir` (optional `?key=`, `?known_hosts=`, `?host_key=SHA256:…`, `?insecure=true`, `?timeout=`), local uses `local://subfolder` or `file:///abs/path` inside the delivery volume, Apprise uses service URLs; generic webhooks return a one-time `signing_secret` |
| `update_channel` | `channel_id` + optional `name`, `url`, `type`, `mode`, `enabled` | updates a channel; changed URLs or channel types are revalidated and re-encrypted |
| `test_channel` | `channel_id` | sends a one-off test message/file; returns status, HTTP code (when applicable), duration, bytes and error; updates test health |
| `rotate_channel_secret` | `channel_id` | replaces a webhook signing secret and returns the new secret once |
| `delete_channel` | `channel_id` | destructive; explicit operator request only |
| `list_deliveries` | optional `limit=50`, `channel_id`, `job_id` | recent delivery attempts with channel/job names, status, HTTP code, items, attempts, bytes, duration and error |
| `retry_delivery` | `delivery_id` | requeues a failed/skipped job delivery using the stored run results |
| `queue_status` | none | pending/sent delivery counts |

Tool results are MCP structured content objects with matching JSON text. Tools
carry standard MCP annotations (`readOnlyHint`, `destructiveHint`,
`idempotentHint`, `openWorldHint`); treat delete tools and
`rotate_channel_secret` as destructive and confirm them with the operator
before calling. Tool failures return an MCP error result (`isError: true`)
whose text is `{"ok": false, "error": "...", "error_type": "...", "hint": "...",
"docs_resource": "...", "retryable": false}` plus `field`/`expected` when a
specific input failed; treat the error as authoritative, explain the category
to the operator in product terms and fix inputs before retrying. Do not retry
destructive operations. Run error/warning fields are sanitized while scraped
item content and samples pass through unchanged.

## Recipe reference (source)

Recipes are YAML or JSON stored in the source revision.

### HTML / browser engine (`http` or `browser`)

```yaml
steps:
  - goto: /                  # required; relative to base_url
  - wait_for: "article"      # optional: {selector, timeout_ms, ms}
  - click: "button.load"     # browser engine only; optional: true to ignore errors
  - wait: 1000               # ms
  - scroll: 3                # browser engine only; times
  - eval: "window.scrollTo(0, 0)"   # browser engine only; js, optional
extract:
  item: "article.card"       # repeating block selector
  fields:                    # map output field name -> rule
    title: "h2"              # text content
    url: "h2 a@href"         # attribute; href/src/action absolutised
    content: "p.summary"
    price_eur:               # full field rule
      from: [".price", ".cost"]   # fallback selectors
      attribute: "data-amount"
      transforms: [trim, number]
      regex: "([0-9]+[.,][0-9]{2})"
      group: 1
      default: "0"
    published: "time@datetime"
  max_items: 20              # 1..200
  follow: false              # true to fetch each item URL and use article_fields
  article_fields: {}         # fields extracted from the followed page
  js: ""                     # optional custom browser JS extractor
  follow_concurrency: 4      # 1..16
  jsonld:                    # optional schema.org JSON-LD mapping (field -> dotted path)
    posted_date: "datePosted"
    salary_min: "baseSalary.value.minValue"
  paginate:                  # browser engine: click "load more"/next up to max_pages
    next: "a.next"
    max_pages: 5             # clamped 1..20
    wait_ms: 600
```

- Core keys: `title`, `url`, `content`, `published`/`date`. Any other key is a
  custom field stored under `item.fields.<name>`.
- Transforms: `trim`, `collapse_whitespace`, `lower`, `upper`, `strip_html`,
  `absolute_url`, `unescape`, `date`, `number`.
- `http` engine does not support `click`/`scroll`/`extract.js` (unless optional
  for click/eval); use `engine="browser"` when those are required or content is
  JavaScript-rendered.
- A recipe may extract custom fields only; `title` falls back to the item URL.

### JSON API engine

```yaml
json:
  url: "/api/items"
  items: "results"           # empty string means the response root is one item
  fields:
    title: "name"
    content: "description"
    url: "/items/{id}"
    price_eur: "price.amount"
  lookups: {}                # optional cross-reference maps
  max_items: 100             # 1..500
```

### Sitemap engine

```yaml
sitemap:
  url: "https://example.com/sitemap.xml"
  url_prefix: "https://example.com/articles/"
  url_contains: "/articles/"
  sort_lastmod: true
  max_items: 25              # 1..200
  max_age_days: 0
```

## Workflow reference (job)

```yaml
version: 1
inputs:
  max_items: 20
steps:
  - id: keep
    type: filter
    when: "{{ item.title | length > 0 }}"
  - id: shape
    type: set
    fields:
      headline: "{{ item.title | trim }}"
      price_eur: "{{ item.fields.price | default('0') }}"
  - id: dedupe
    type: dedupe
    by: [url, title]
  - id: branch
    type: condition
    when: "{{ 'sale' in (item.title | lower) }}"
    then: []
    else: []
  - id: sort
    type: sort
    by: published
    order: desc
  - id: cap
    type: limit
    max: "{{ inputs.max_items }}"
  - id: cleanup
    type: python
    code: |
      def transform(item, ctx):
          item["title"] = " ".join(item["title"].split())
          return item
```

- Steps: `filter`, `set`, `dedupe`, `sort`, `limit`, `condition`, `python`. Wraith does not run AI enrichment in workflows; do analysis downstream from delivered or exported data.
- Jinja sandbox is restricted: no imports, file/network access, dunder access or
  arbitrary methods. Filters include `lower`, `upper`, `trim`, `replace`,
  `default`, `length`, `join`, `split`, `int`, `float`, `string`, `contains`,
  `startswith`, `endswith`, `regex_search`, `regex_replace`, `date`, `urljoin`.
- `set` writes core keys to core fields and all other keys to `item.fields`.
- Preview evaluation uses full sample item content (not display-truncated text);
  a warning is returned when `sample_limit` omits sampled items.
- `transforms: [number]` preserves decimals and normalises separators; workflow
  `sort` sorts numeric values and numeric strings numerically (cast fields with
  `number` or a `python` step when you need a numeric value).
- Sample snapshots store up to 50 items for preview/UI; inspect the job run or
  stored results for the full output.
- Manual job runs and retries reprocess existing job items by default
  (`reprocess_existing=true`); scheduled/incremental runs evaluate only newly
  stored items.
- `python` runs sandboxed `transform(item, ctx)`; return the item or `None` to
  drop it. Safe builtins include `isinstance`, `type`, `hasattr`, `len`, `str`,
  `int`, `float`, `bool`, `list`, `dict`, `set`, `tuple`, `range`, `enumerate`,
  `zip`, `min`, `max`, `sum`, `sorted`, `any`, `all`, `abs`, `round`, plus `json`,
  `re`, `math`, `datetime`. Unsupported names and dunder/import constructs are
  rejected by `validate_workflow` before preview.
- Always `validate_workflow` then `preview_workflow` before `create_job`.

## Error handling and edge cases

| Symptom | Interpretation | Next action |
|---|---|---|
| `fetch_page`/`browser_render` error "could not be reached anonymously" | transient anonymity/egress failure | wait briefly, retry bounded; do not switch to direct fetching |
| Render returns very little content / thin shell | page needs JS or waits longer | use `browser_render`, or retry with larger `wait_ms`; inspect DOM outline |
| `analyze_page` candidate count 0 | selectors didn't match or wrong engine | try browser render, inspect item selector from DOM outline |
| `refresh_sample` count 0 | recipe selector/engine mismatch | adjust recipe via `update_source`; re-run `refresh_sample` |
| Sample count lower than expected | selector too narrow / pagination / max_items | widen selector or adjust `max_items`; note pagination limits in summary |
| `validate_recipe` errors | schema/selector problem | fix reported field/step; do not create source until valid |
| `preview_workflow` count 0 | filter too strict or wrong field name | inspect preview step counts/warnings; adjust condition/field path |
| Run `partial` with warning | a source failed while others succeeded | inspect run warnings; fix failing source or workflow; do not claim success without noting warning |
| Job run `error` | execution failed | inspect error/warnings in run, fix before re-running |
| Job run `cancelled` | operator cancelled a running/queued run | retry when ready |
| `probe_recipe` error `validation_error` | recipe did not validate | fix reported fields/actions before creating a source |
| `create_source` error asking for access mode | operator's source access mode wasn't specified | ask the operator to choose Tor, proxy pool or direct for that source, then retry with `egress_mode` explicitly |
| Preview warning about sample limit | preview only evaluated the first N of more sampled items | raise `sample_limit` or narrow the workflow; do not claim full coverage from a truncated preview |

## Report format for operators

Summarize the concrete result, not internal mechanics:

- Source name/id, base URL, engine, fields extracted and current schedule.
- Sample count and any fields that came back empty.
- Workflow steps and preview counts.
- Job name/id, latest run status and counts.
- Delivery channel status only if configured.
- What remains unverified or needs the operator's decision.
