# Files, archives and formats

Sources can fetch a per-item file or archive after discovery with the generic
`files` stage. It works with any discovery extractor (`http`, `browser`,
`sitemap`, `json` or `feed`).

## Supported formats

| Category | Formats | Behaviour |
|---|---|---|
| Archives | ZIP, 7z, TAR, TAR.GZ, TAR.BZ2, TAR.XZ, TAR.LZMA, TAR.ZST | Sniffed by magic bytes/container structure; only selected members are read |
| Single compressed files | GZIP, BZIP2, XZ, LZMA, ZSTD | Decompressed in memory within limits and then treated as a file/document |
| Documents | DOCX, XLSX, PPTX, ODT, ODS, EPUB, text-based PDF | Extracts readable text in memory; no macros or embedded objects are run |
| Structured and plain text | UTF-8 text, CSV, TSV, JSONL/NDJSON, JSON, XML | Classified/validated; XML DTD/entity attacks are rejected |

Files can be merged into `content` or written to named `fields`. The generic
`extract_lines` transform extracts regex matches line by line and returns
`filename:line: value` references (or `line: value` when no filename metadata is
available). Its options are `pattern`, `group`, `ignore_blocks`, `ignore_inline`,
`strip`, `skip`, `trim`, `ignore_empty`, `max_matches`, `max_chars` and
`prefix`; Wraith core contains no TeX-specific code. The example below configures
it for TeX comments, including escaped `%`, verbatim environments, inline
`\verb`, tooling directives and separator lines.

## Recipe shape

```yaml
extractor: feed

throttle:
  min_interval_seconds: 3
  max_concurrency: 1
  max_requests_per_run: 100

feed:
  url: "https://export.arxiv.org/api/query?search_query=cat:cond-mat.*&start=0&max_results=10"
  item: "entry"
  fields:
    title: "title"
    url: "id"
    published: { from: "published", transforms: [date] }
    content: "summary"
    arxiv_id: { from: "id", regex: "/([^/]+)$", group: 1 }

files:
  url: "https://arxiv.org/src/{arxiv_id}"
  include: ["**/*.tex"]
  exclude: ["**/.*"]
  mode: merge                  # or per_file
  content:
    transform: extract_lines
    options:
      pattern: '(?:^|[^\\])(?:\\\\)*%(?P<value>.*)$'
      group: "value"
      ignore_blocks:
        - start: '\\begin\{(verbatim\*?|Verbatim|lstlisting|minted|alltt)\}'
          end: '\\end\{(verbatim\*?|Verbatim|lstlisting|minted|alltt)\}'
      ignore_inline:
        - '(?<!\\)\\verb\*?([^\sA-Za-z])(.*?)\1'
      strip: '^[%\s]+'
      trim: true
      ignore_empty: true
      skip:
        - '^(?:!TEX\b|!BIB\b|-\*-)'
        - '^[-=_*~#.\s]{2,}$'
      max_matches: 200
      max_chars: 20000
  fields:
    comments:
      include: ["**/*.tex"]
      transform: extract_lines
      options:
        pattern: '(?:^|[^\\])(?:\\\\)*%(?P<value>.*)$'
        group: "value"
  scan: true
  max_archive_bytes: 30000000
  max_uncompressed_bytes: 50000000
  max_file_bytes: 5000000
  max_members: 500
  max_files: 25
  max_output_chars: 100000
```

- `mode: merge` joins selected files deterministically into content/fields;
  `mode: per_file` emits one item per selected file with a unique `#file=...`
  URL suffix.
- `content: false` disables content extraction when only named `fields` are
  wanted.
- For HTTP listings whose item URL is the archive/file itself, set
  `extract.follow: false` so it is not also parsed as an HTML article.
- Per-source `throttle` controls start-to-start request pacing, concurrency and
  the request budget across discovery, follows and file downloads.

Live-tested recipes for Atom/arXiv tar.gz, GNU FTP tar.gz, GitHub JSON zipball,
CRAN single gzip and RFC plain text are in
[`examples/`](https://github.com/getwraith/wraith/tree/main/examples).

## Limits

| Setting | Default | Purpose |
|---|---|---|
| `max_archive_bytes` | 20,000,000 | Compressed response payload cap (configurable up to 200 MB) |
| `max_uncompressed_bytes` / `max_total_bytes` | 20,000,000 | Total uncompressed archive cap (up to 500 MB) |
| `max_file_bytes` | 2,000,000 | Per selected file cap (up to 100 MB) |
| `max_members` | 500 | Maximum entries in an archive |
| `max_files` | 25 | Maximum selected files per item |
| `max_output_chars` | 100,000 | Combined extracted text/document output cap |
| `scan` | `true` | Malicious-content heuristic scanning and skipping |

The egress client also caps HTTP responses with `EGRESS_MAX_BYTES` (default
25 MB). Raise the source limits only as high as the source needs; documents and
archives are bounded in memory, compressed tar readers stream, and very large
JSON/XML payloads skip deep validation to avoid large parse trees. A single
selected compressed/plain file is still materialized up to
`min(max_file_bytes, max_total_bytes)` while decoded and transformed.

Scheduled source runs use `WRAITH_RUN_TIMEOUT_SECONDS` (default 1800 seconds;
set `0` to disable) so a paced source is not cancelled mid-run.

## Limitations and safety

- **No disk extraction:** archives are processed transiently in memory. Absolute
  paths, `..` traversal, symlinks, hardlinks, devices and other non-regular
  entries are ignored or warned on.
- **Warnings do not fail the source:** malformed, oversized, encrypted or
  suspicious files are skipped with a warning, and the original discovery item
  is preserved.
- **Unsupported formats:** RAR and password-protected ZIP/7z archives are not
  supported. Nested archives inside archives are skipped by default.
- **Documents:** extraction returns readable text only (no layout, images or
  formatting). Macro-enabled/embedded-object Office files are skipped; PDFs
  without a text layer require downstream OCR; HTML/RTF are not converted.
- **Malware scanning is heuristic, not antivirus:** `files.scan: true` skips
  executable/script member names, PE/ELF/Mach-O/Java/WebAssembly/OLE payloads,
  active PDFs, nested archives, macro-enabled documents and the EICAR test
  signature. `files.scan: false` is an explicit operator-risk opt-out.
- **Structured text:** XML must be well-formed and safe (DTD/entity payloads are
  rejected). CSV/TSV/JSONL/JSON are returned as preserved text; there is no
  column/record mapping yet. Deep validation is skipped above 1 MB to bound
  memory.

## Live test data

[`examples/live-format-sources.yaml`](https://github.com/getwraith/wraith/blob/main/examples/live-format-sources.yaml)
lists live, licensed fixtures for every supported format with source and
license metadata (Apache-2.0 test data from Apache Commons Compress, POI,
PDFBox and ODF Toolkit; XZ Utils 0BSD; klauspost/compress BSD-3; CC0/public
government datasets; MIT qsv data; W3C EPUBCheck BSD-3; Arch Linux package
metadata). Validate them through Wraith egress with:

```bash
python3 scripts/live_format_check.py --egress-mode tor
```
