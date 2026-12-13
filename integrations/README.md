# Connect an agent to LRS Interactive

Start with a free local lookup. Ask your agent to run only `lrs_find_tools` with
`{"query":"PDF table extraction"}`. Look for `lrs_document_tables` in the results.
This searches the installed catalog. No website, document, model or wallet is needed for the lookup itself.

## Local clients

Install Node.js 22 or newer with npm. Review the [published package](https://www.npmjs.com/package/@lrsinteractive/mcp)
and run the command below in a terminal before connecting a desktop client.
The first run downloads the package. Expect `0.1.0`.

```sh
npx --yes --package @lrsinteractive/mcp@0.1.0 -- lrs-mcp --version
```

Merge just the LRS entry into your chosen configuration, keeping existing servers.
Restart the client and enable the server only in a trusted workspace.

| Client | Setup |
| --- | --- |
| [Cursor](https://cursor.com/docs/context/mcp) | Merge [mcp.json](mcp.json) into `.cursor/mcp.json`. |
| [Claude Code](https://code.claude.com/docs/en/mcp) | Merge [mcp.json](mcp.json) into the project's `.mcp.json` and approve the server when prompted. |
| [Gemini CLI](https://geminicli.com/docs/tools/mcp-server/) | Merge [mcp.json](mcp.json) into `.gemini/settings.json`. |
| [VS Code](https://code.visualstudio.com/docs/copilot/customization/mcp-servers) | Merge [vscode.json](vscode.json) into `.vscode/mcp.json`. |
| [Codex](https://developers.openai.com/codex/mcp/) | Add [codex.toml](codex.toml) to `~/.codex/config.toml`. |

If your client cannot launch npx, including on native Windows, use the local installation below.
Replace the command with the absolute path to Node and the arguments with a single absolute
path to `integrations/.runtime/node_modules/@lrsinteractive/mcp/server.mjs`. Use forward slashes
in JSON paths on Windows. Keep credentials out of the configuration.

## Python

Use a fresh virtual environment with Python 3.12. Run these from this directory.
Both examples use the local server directly. They make no model calls and need no API keys.

```sh
npm install --prefix .runtime --no-save --ignore-scripts --no-audit --no-fund @lrsinteractive/mcp@0.1.0
python -m pip install -r requirements.txt
python verify.py
python clients.py openai
python clients.py langchain
```

[clients.py](clients.py) demonstrates the OpenAI Agents SDK and LangChain MCP adapters.
Each should report 25 tools, including two utilities. [verify.py](verify.py) compares the
installed package with this repository's OpenAPI snapshot, including prices and required
fields. It also starts the server and checks the free lookup. It never exercises paid routes.

## From discovery to a paid result

Use the [five task recipes and offline examples](../acquisition-workflows/WORKLOADS.md) to select and budget a request before connecting a buyer. The same recipe inputs work with the OpenAI Agents SDK and LangChain tool discovery examples.

The configurations above expose tools. They do not equip a client to pay. An unsigned
request to a paid route can return a 402 challenge as an MCP error. Stop there unless
the wallet owner has authorized an x402 v2 buyer for the specific request and budget.
Never paste wallet keys, signed headers or recovery tickets into chat.
The [PDF workflow](../skills/lrs-interactive/references/PDF_TABLE_WORKFLOW.md) provides
a public sample and quote instructions. Verify the live price, network and recipient.
If the package rejects a changed price, check for an updated version. After an uncertain
payment, reconcile the attempt before retrying.

## AgentCash discovery

To inspect the published API, use the [discovery CLI](https://agentcash.dev/discovery).

```sh
npx --yes --package @agentcash/discovery@1.7.5 -- discovery discover https://api.lrsinteractive.co
npx --yes --package @agentcash/discovery@1.7.5 -- discovery check https://api.lrsinteractive.co/v1/document/tables
```

This repository contains a catalog snapshot. The API host serves its own copy.
For a release, apply the contact and guidance fields to the current catalog generator,
preserve the active pricing profile and serve [favicon.png](../favicon.png) at the origin root.
Repeat discovery against the host after publication. Discovery alone cannot confirm a funded purchase.
