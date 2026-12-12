"""Offline checks for config consistency, reference prices and MCP discovery."""
import asyncio
import json
from decimal import Decimal
from pathlib import Path
import tomllib
import unittest

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client
from clients import LAUNCH, SERVER, QUERY

HERE = Path(__file__).resolve().parent


def read(path):
    return json.loads(path.read_text(encoding="utf-8"), parse_float=Decimal)


class IntegrationTests(unittest.IsolatedAsyncioTestCase):
    def test_launchers(self):
        version = read(SERVER.with_name("package.json"))["version"]
        expected = ["--yes", "--package", f"@lrsinteractive/mcp@{version}", "--", "lrs-mcp"]
        for cfg in [
            read(HERE / "mcp.json")["mcpServers"]["lrs"],
            read(HERE / "vscode.json")["servers"]["lrs"],
            tomllib.loads((HERE / "codex.toml").read_text())["mcp_servers"]["lrs"],
        ]:
            self.assertEqual(cfg["command"], "npx")
            self.assertEqual(cfg["args"], expected)

    async def test_catalog(self):
        routes = read(SERVER.with_name("catalog.json"))["routes"]
        paths = read(HERE.parent / "openapi.json")["paths"]
        self.assertEqual(set(paths), {r["path"] for r in routes})
        self.assertEqual(len(routes), len(paths))
        async with stdio_client(StdioServerParameters(**LAUNCH)) as streams:
            async with ClientSession(*streams) as client:
                await client.initialize()
                tools = {t.name: t for t in (await client.list_tools()).tools}
                self.assertEqual(set(tools), {r["name"] for r in routes} |
                                 {"lrs_find_tools", "lrs_recover_result"})
                for route in routes:
                    with self.subTest(path=route["path"]):
                        post = paths[route["path"]]["post"]
                        price = post["x-payment-info"]["price"]
                        self.assertEqual((price["mode"], price["currency"]), ("fixed", "USD"))
                        self.assertEqual(Decimal(price["amount"]), Decimal(route["price"]))
                        self.assertIn("402", post["responses"])
                        schema = post["requestBody"]["content"]["application/json"]["schema"]
                        tool = tools[route["name"]]
                        self.assertEqual(set(schema.get("required", [])),
                                         set(tool.inputSchema.get("required", [])))
                response = await client.call_tool("lrs_find_tools", QUERY)
                self.assertFalse(response.isError)
                self.assertIn("lrs_document_tables", response.content[0].text)


if __name__ == "__main__":
    unittest.main()
