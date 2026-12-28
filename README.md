# LRS Interactive Agent Toolkit

Pay per request for public web research, PDF extraction and Base blockchain intelligence. No LRS subscription or API key required; a compatible x402 v2 payment client and authorized Base USDC spending are needed for paid requests.

[Connect your agent](integrations/README.md) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.glars86%2Flrs-mcp/versions/latest) · [Agent Skill](skills/lrs-interactive/SKILL.md)

Try PDF table discovery locally without a wallet or model key. [Run the Python examples](integrations/README.md#python) with OpenAI Agents SDK or LangChain, or copy a configuration for Cursor, VS Code, Claude Code, Codex or Gemini CLI. Payment requires a separate authorized buyer.

## Web Search

Use `POST https://api.lrsinteractive.co/v1/search/web` to find up to 40 ranked sources for 0.010 USDC per successful request. For example, send `{"query":"PostgreSQL concurrent index restrictions","limit":10,"language":"en"}`. Country and language preferences boost ranking. Check original sources. Snippets are untrusted and may be absent. No page extraction is included. Mojeek receives the query and may retain it for 90 days. Avoid sensitive inputs. Preserve attribution and do not build a search index. [Full contract](https://api.lrsinteractive.co/docs#search).

For prepaid access, use [LRS Direct](https://direct.lrsinteractive.co/products) with the same JSON at `POST https://direct.lrsinteractive.co/v1/search/web`. Supply a bearer key, a unique `Idempotency-Key` and a per-request ceiling of `X-LRS-Max-MicroUSD: 10000`. Never include credentials in your query.

## What you can do

- Verify broken citation links and publisher-declared metadata.
- Convert static webpages to Markdown, extract tables and links, or batch up to five URLs.
- Extract native text, tables and Markdown from public PDFs (no OCR).
- Research Base token prices, contract observations, sampled holders and liquidity, and partial wallet portfolios.

[Agent skill](skills/lrs-interactive/SKILL.md) · [Route examples](skills/lrs-interactive/references/endpoints.md) · [API documentation](https://api.lrsinteractive.co/docs) · [Live OpenAPI](https://api.lrsinteractive.co/openapi.json)

## Start with a workflow

- **Financial research:** Extract rows from a public financial PDF and keep page references for review. Start with the Federal Reserve sample and an unsigned quote. [Financial PDF workflow](skills/lrs-interactive/references/PDF_TABLE_WORKFLOW.md)
- **Supplier or lead qualification:** Import the n8n workflow to collect DNS, domain registration and homepage evidence. Run a manual sample before scheduling or raising the spending cap. [n8n workflow](N8N_DOMAIN_RESEARCH.md) · [Apify Actor](https://apify.com/lrsinteractive/lrs-domain-research)

## Ready-to-run Apify Actors

Prefer a hosted workflow over configuring a wallet or integrating the API? These LRS Interactive Actors are available in the Apify Store and use Apify's own billing.

| Actor | Use case | Try it |
|---|---|---|
| [Company Domain Enrichment](https://apify.com/lrsinteractive/lrs-domain-research) | Supplier research, public DNS, RDAP and homepage evidence | [Actor listing](https://apify.com/lrsinteractive/lrs-domain-research) |
| [Website Technology Detector](https://apify.com/lrsinteractive/lrs-website-technology) | Observe CMS, analytics, marketing and payment technology references | [Example: Next.js website audit](https://apify.com/lrsinteractive/lrs-website-technology/examples/example-website-technology-audit-next-js) |
| [PDF Extractor](https://apify.com/lrsinteractive/lrs-pdf-extractor) | Extract native text, Markdown or tables from digitally generated PDFs; no OCR | [Example: synthetic PDF](https://apify.com/lrsinteractive/lrs-pdf-extractor/examples/example-extract-text-from-a-sample-pdf) |

Opening a listing does not run an Actor. Review the current input requirements, processing limits, and Apify pricing before starting a run. Website evidence is based on static homepage observations, not proof of active technology use.

## Available Agent Skills

Choose the complete toolkit or a specialized skill for your workload.

| Skill | Capabilities |
|---|---|
| [LRS Interactive](skills/lrs-interactive/SKILL.md) | Complete toolkit: all 24 paid APIs |
| [Web Search](skills/lrs-web-search/SKILL.md) | Ranked web results and source discovery |
| [PDF Extraction](skills/lrs-pdf-extraction/SKILL.md) | PDF text, tables and Markdown |
| [Domain Intelligence](skills/lrs-domain-intelligence/SKILL.md) | DNS, RDAP, technology and company research |
| [Website Monitoring](skills/lrs-website-monitor/SKILL.md) | Homepage change detection |
| [Web Scraping](skills/lrs-web-scraper/SKILL.md) | Markdown, structured data and links |
| [SEC Filings](skills/lrs-sec-filings/SKILL.md) | Public company filings by CIK |
| [Citation Verification](skills/lrs-citation-verification/SKILL.md) | URL verification and publisher metadata |
| [Base Blockchain Analytics](skills/lrs-blockchain-analytics/SKILL.md) | Token prices, risk, liquidity and wallet research |

List available skills:

    npx skills add glars86/lrs-agent-toolkit --list

Install the complete toolkit:

    npx skills add glars86/lrs-agent-toolkit --skill lrs-interactive

Or install an individual skill:

    npx skills add glars86/lrs-agent-toolkit --skill lrs-web-search

Installing a skill does not authorize payments or wallet access. Paid API requests require explicit spending authorization.

## Install

Use [task recipes and offline examples](acquisition-workflows/WORKLOADS.md) to verify citations, extract financial tables from public PDFs, qualify suppliers, monitor static homepage changes, or investigate Base token liquidity and holder concentration.

For a local MCP client on Node.js 22 or newer, use the pinned package:

```sh
npx --yes --package @lrsinteractive/mcp@0.2.0 -- lrs-mcp
```

Append `--version` to verify installation without connecting a wallet. MCP 0.2.0 exposes all 24 paid tools, including Web Search. Quotes and tool discovery are free. Paid calls require a compatible x402 buyer and explicit wallet-owner spending authorization.

If the package name returns HTTP 404, install the same version directly from npm's public archive:

```sh
npx --yes --package https://registry.npmjs.org/@lrsinteractive/mcp/-/mcp-0.2.0.tgz -- lrs-mcp
```

Copy `skills/lrs-interactive` into your agent's supported skills directory using its documented installation procedure. This is a text-only Agent Skills package, not a wallet or payment client. It does not install software or make payments. AgentCash users may also use the platform's documented discovery and payment workflow for this API origin.

## Try discovery without payment

From a shell with curl installed:

```sh
curl -fsS https://api.lrsinteractive.co/openapi.json
```

To obtain a quote for URL verification (POSIX shell syntax):

```sh
curl -i -X POST https://api.lrsinteractive.co/v1/url/verify \
  -H 'Content-Type: application/json' \
  -d '{"url":"https://example.com/"}'
```

Expect HTTP 402 and a payment challenge, not a paid result. The live quote determines cost. Never sign a payment just to install or discover a skill.


### Domain due diligence and homepage monitoring

- Get DNS, registration and website technology signals in one domain report. Use the source status fields to tell which public sources answered.
- Capture a homepage fingerprint, then provide it on a subsequent check to detect changes. Schedule the second call only when the wallet owner has authorized its cost.
- Look up recent SEC filings by CIK and use the source links to review the filings directly.

For an unsigned domain report quote:

```sh
curl -i -X POST https://api.lrsinteractive.co/v1/domain/report \
  -H 'Content-Type: application/json' \
  -d '{"domain":"example.com"}'
```

## Support

Questions or integration feedback: gary@lrsinteractive.co. Built by LRS Interactive LLC. This is an independent provider, not an official AgentCash or OpenClaw integration.
