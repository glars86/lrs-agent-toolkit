# Endpoint reference

All routes accept POST JSON at `https://api.lrsinteractive.co`. Examples are illustrative inputs, not instructions to execute paid calls. Use only the needed endpoints. Check the live OpenAPI and unsigned HTTP 402 quote before spending.

| Endpoint | Standard USDC | Trial USDC (Dec 11, 2026 snapshot) |
|---|---:|---:|
| `/v1/url/verify` | 0.005 | 0.002 |
| `/v1/url/metadata` | 0.01 | 0.002 |
| `/v1/url/batch` | 0.02 | 0.005 |
| `/v1/web/extract` | 0.005 | 0.002 |
| `/v1/web/structured` | 0.015 | 0.003 |
| `/v1/web/links` | 0.005 | 0.001 |
| `/v1/web/batch` | 0.02 | 0.005 |
| `/v1/crypto/price` | 0.01 | 0.003 |
| `/v1/crypto/risk` | 0.025 | 0.01 |
| `/v1/crypto/portfolio` | 0.05 | 0.005 |
| `/v1/crypto/holders` | 0.025 | 0.005 |
| `/v1/crypto/liquidity` | 0.025 | 0.005 |
| `/v1/crypto/report` | 0.1 | 0.01 |
| `/v1/document/text` | 0.015 | 0.005 |
| `/v1/document/tables` | 0.05 | 0.008 |
| `/v1/document/markdown` | 0.025 | 0.003 |

Historical prices above are not guarantees; live quote controls. USDC has six decimal places.

## URL Verification
`POST /v1/url/verify`

LRS Interactive: Verify a URL and check website availability for research citation links, link rot, and HTTP preflight checks. Returns reachability, exact HTTP status, final URL after redirects, redirect chain, content type, elapsed time and errors for one public URL. Validates accessibility, not factual accuracy or phishing risk.

Example input:
```json
{
  "url": "https://example.com/"
}
```

Top-level response fields: `requested_url`, `final_url`, `status_code`, `http_response_received`, `successful`, `redirects`, `content_type`, `error`, `elapsed_ms`.

Search terms: url verification, broken links, http status, redirect checker, source validation

## Webpage Metadata
`POST /v1/url/metadata`

LRS Interactive: Extract webpage metadata for article research and citation preparation: page-declared title, description, author, publication date, site name and canonical URL when available. Includes HTTP reachability, status and redirect provenance. Publisher-declared fields are not independently verified.

Example input:
```json
{
  "url": "https://example.com/"
}
```

Top-level response fields: `requested_url`, `final_url`, `status_code`, `http_response_received`, `successful`, `redirects`, `content_type`, `error`, `elapsed_ms`, `metadata`, `metadata_status`, `body_truncated`.

Search terms: webpage metadata, article metadata, publication date, canonical url, source provenance

## Batch URL Checker
`POST /v1/url/batch`

LRS Interactive: Batch URL verification and broken link checking for up to five supplied public URLs in one request. Returns reachability, HTTP status, redirect destinations and per-URL results for website availability checks and research source triage. Checks supplied URLs, not a site crawl.

Example input:
```json
{
  "urls": [
    "https://example.com/"
  ]
}
```

Top-level response fields: `count`, `successful`, `results`.

Search terms: batch url check, broken links, http status, website availability, citation links

## Webpage to Markdown
`POST /v1/web/extract`

LRS Interactive: Convert a public webpage to clean Markdown for article reading, documentation extraction, web research and retrieval pipelines. Returns extracted static HTML content, page metadata, source URL, redirects and truncation indicators. Static pages only; no JavaScript rendering.

Example input:
```json
{
  "url": "https://example.com/"
}
```

Top-level response fields: `requested_url`, `final_url`, `status_code`, `http_response_received`, `successful`, `redirects`, `content_type`, `error`, `elapsed_ms`, `metadata`, `metadata_status`, `body_truncated`, `markdown`, `markdown_truncated`, `content_selection`, `extraction_status`, `provenance`.

Search terms: webpage to markdown, web scraping, article extraction, url to markdown, content extraction

## Structured Web Data
`POST /v1/web/structured`

LRS Interactive: Extract structured data from a website: HTML tables with cell spans, JSON-LD and Schema.org declarations, and Open Graph metadata from public static HTML. Structured JSON with source provenance and truncation indicators for data collection and research. No JavaScript rendering.

Example input:
```json
{
  "url": "https://api.lrsinteractive.co/docs"
}
```

Top-level response fields: `requested_url`, `final_url`, `status_code`, `http_response_received`, `successful`, `redirects`, `content_type`, `error`, `elapsed_ms`, `metadata`, `metadata_status`, `body_truncated`, `tables`, `json_ld`, `open_graph`, `invalid_json_ld_count`, `structured_truncated`, `extraction_status`, `provenance`.

Search terms: structured data, html tables, json-ld, schema.org, open graph

## Webpage Link Extraction
`POST /v1/web/links`

LRS Interactive: Extract links from a public webpage for research source discovery and link inventories. Returns deduplicated HTML hyperlinks, resolved URLs, anchor text, rel attributes, same-host classification and truncation indicators. No crawling or destination verification.

Example input:
```json
{
  "url": "https://api.lrsinteractive.co/docs"
}
```

Top-level response fields: `requested_url`, `final_url`, `status_code`, `http_response_received`, `successful`, `redirects`, `content_type`, `error`, `elapsed_ms`, `metadata`, `metadata_status`, `body_truncated`, `links`, `base_url`, `base_ignored`, `anchors_examined`, `anchors_skipped`, `links_truncated`, `link_count`, `same_host_count`, `other_host_count`, `extraction_status`, `provenance`.

Search terms: link extraction, hyperlinks, anchor text, html links, web research

## Batch Webpage to Markdown
`POST /v1/web/batch`

LRS Interactive: Batch web scraping and content extraction from one to five public URLs in a single request. Converts static HTML to Markdown with metadata, ordered per-page results and errors under shared time and size limits. Fixed price when at least one page yields content; no settlement if all fail. No JavaScript rendering.

Example input:
```json
{
  "urls": [
    "https://example.com/"
  ]
}
```

Top-level response fields: `count`, `successful`, `failed`, `partial`, `skipped`, `elapsed_ms`, `results`.

Search terms: batch scraping, batch url extraction, webpage to markdown, content extraction, web research

## Base Token Spot Price
`POST /v1/crypto/price`

LRS Interactive: Look up Base mainnet ERC-20 token spot prices in USDC and compare direct USDC pools on Uniswap V2, Uniswap V3 and Aerodrome volatile pools. Returns selected pool, holdings, cross-pool spreads and block provenance. Not a market-wide or executable quote; no settlement without a qualifying snapshot.

Example input:
```json
{
  "token_address": "0x4200000000000000000000000000000000000006"
}
```

Top-level response fields: `chain_id`, `network`, `block_number`, `block_hash`, `block_timestamp_utc`, `rpc_calls`, `elapsed_ms`, `limitations`, `token`, `quote_token`, `spot_price_usdc`, `primary_pool`, `selection_method`, `minimum_quote_holdings_usdc`, `pools_checked`, `pools_absent`, `pools_inactive`, `usable_pools`, `eligible_pools`, `all_pool_spread_pct`, `eligible_pool_spread_pct`, `pools`.

Search terms: base token price, erc20 price, uniswap, aerodrome, dex price

## Base Token Contract Risk
`POST /v1/crypto/risk`

LRS Interactive: Analyze Base ERC-20 token contract risk indicators for due diligence: token metadata and supply, bytecode hashes, reported owner/admin roles and pause status, ERC-1967, standard ERC-1167 and legacy ZeppelinOS proxy indicators. Returns evidence with block provenance, not a security audit or safety rating.

Example input:
```json
{
  "token_address": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
}
```

Top-level response fields: `chain_id`, `network`, `block_number`, `block_hash`, `block_timestamp_utc`, `rpc_calls`, `elapsed_ms`, `limitations`, `token`, `contract`, `metadata_probes`, `roles`, `paused`, `proxy_slots`, `proxy_patterns`, `standard_erc1167_detected`, `indicators`.

Search terms: token risk, erc20 contract, proxy detection, admin roles, base

## Base Wallet Portfolio
`POST /v1/crypto/portfolio`

LRS Interactive: Analyze a Base wallet portfolio and estimated holdings value. Indexed ERC-20 discovery with independent native and token balance verification, bounded direct USDC pool prices, separate provider USD estimates, allocation and coverage. Up to 50 ERC-20 holdings and five price lookups; partial inventory, not a complete valuation or executable quote.

Example input:
```json
{
  "wallet_address": "0xbdfFc370Be166F5448315B50aB42Ee2C03D12246"
}
```

Top-level response fields: `chain_id`, `network`, `block_number`, `block_hash`, `block_timestamp_utc`, `rpc_calls`, `elapsed_ms`, `limitations`, `wallet_address`, `native_eth`, `holdings`, `coverage`, `indexed_calls`.

Search terms: wallet portfolio, erc20 balances, base wallet, token holdings, portfolio analysis

## Base Token Holder Analysis
`POST /v1/crypto/holders`

LRS Interactive: Analyze Base ERC-20 token holder concentration and supply distribution. Up to 20 indexed holder candidates with independently checked on-chain balances and total supply, top 1/5/10/20 sample shares, holder code presence, coverage and block provenance. Address concentration, not beneficial ownership or guaranteed global ranking.

Example input:
```json
{
  "token_address": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
}
```

Top-level response fields: `chain_id`, `network`, `block_number`, `block_hash`, `block_timestamp_utc`, `rpc_calls`, `elapsed_ms`, `limitations`, `token`, `holders`, `concentration`, `coverage`, `indexed_calls`.

Search terms: token holders, holder concentration, erc20 supply, base tokens, token distribution

## Base DEX Liquidity Analysis
`POST /v1/crypto/liquidity`

LRS Interactive: Analyze Base token liquidity and recent DEX swap activity across up to three eligible direct USDC pools. Returns token balances, estimated pool asset values and distribution, 120/900-block swap counts, gross and directional USDC flows, coverage and block provenance. Sampled pools only; not executable depth or market-wide trading volume.

Example input:
```json
{
  "token_address": "0x4200000000000000000000000000000000000006"
}
```

Top-level response fields: `chain_id`, `network`, `block_number`, `block_hash`, `block_timestamp_utc`, `rpc_calls`, `elapsed_ms`, `limitations`, `token`, `quote_token`, `spot_price_usdc`, `eligible_pools`, `pools_checked`, `pools_sampled`, `eligible_pools_omitted`, `pool_selection`, `pools`, `sample_asset_value_usdc`, `trading_windows`, `historical_log_queries`.

Search terms: dex liquidity, swap activity, base tokens, usdc pools, trading volume

## Base Token Research Report
`POST /v1/crypto/report`

LRS Interactive: Comprehensive Base token due diligence report combining price, contract risk observations, holder concentration and DEX liquidity/trading evidence at one pinned block. Includes cross-component consistency checks, consolidated findings and full component results. Bounded samples; not a safety rating or executable quote. All four components required.

Example input:
```json
{
  "token_address": "0x4200000000000000000000000000000000000006"
}
```

Top-level response fields: `chain_id`, `network`, `block_number`, `block_hash`, `block_timestamp_utc`, `rpc_calls`, `elapsed_ms`, `limitations`, `token`, `components_completed`, `consistency_checks`, `findings`, `components`, `indexed_calls`.

Search terms: token due diligence, base tokens, contract risk, holder concentration, dex liquidity

## PDF Text Extraction
`POST /v1/document/text`

LRS Interactive: Extract text from a public PDF URL for document research, report reading and indexing. Returns native PDF text page by page, document metadata, SHA256 fingerprint, source provenance and explicit partial coverage. Up to 8 MiB and 50 pages. No OCR or guaranteed reading order; no settlement without useful native text.

Example input:
```json
{
  "url": "https://www.irs.gov/pub/irs-pdf/fw9.pdf"
}
```

Top-level response fields: `sha256`, `bytes`, `page_count`, `pages_processed`, `partial`, `elapsed_ms`, `total_elapsed_ms`, `source`, `limitations`, `metadata`, `pages`.

Search terms: pdf to text, pdf text extraction, document metadata, native pdf text, document research

## PDF Table Extraction
`POST /v1/document/tables`

LRS Interactive: Extract tables from a public PDF URL for financial statements, reports and tabular data research. Returns native PDF table candidates as JSON rows and columns with source strings, page numbers, bounding boxes, document fingerprint and coverage notes. Ruled, aligned numeric and partially ruled layouts; first 10 pages, up to 20 tables. Heuristic, no OCR or guaranteed completeness; no settlement without a useful table.

Example input:
```json
{
  "url": "https://www.federalreserve.gov/publications/files/balance_sheet_developments_report_202412.pdf"
}
```

Top-level response fields: `sha256`, `bytes`, `page_count`, `pages_processed`, `partial`, `elapsed_ms`, `total_elapsed_ms`, `source`, `limitations`, `table_count`, `pages`.

Search terms: pdf table extraction, financial tables, table to json, pdf data extraction, table rows

## PDF to Markdown
`POST /v1/document/markdown`

LRS Interactive: Convert PDF to Markdown for document research and retrieval pipelines. Extracts native PDF content from a public URL into page-level Markdown with heuristic headings, paragraphs, lists and simple tables, plus source fingerprint, provenance, metadata and explicit coverage notes. First 10 pages; no OCR or guaranteed reading order; no settlement without useful Markdown.

Example input:
```json
{
  "url": "https://www.irs.gov/pub/irs-pdf/fw9.pdf"
}
```

Top-level response fields: `sha256`, `bytes`, `page_count`, `pages_processed`, `partial`, `elapsed_ms`, `total_elapsed_ms`, `source`, `limitations`, `metadata`, `pages_with_markdown`, `pages`.

Search terms: pdf to markdown, document conversion, native pdf, markdown extraction, document research
