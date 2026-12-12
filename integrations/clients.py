"""Exercise free local tool discovery through either Python framework."""
import argparse
import asyncio
import shutil
from pathlib import Path

SERVER = Path(__file__).resolve().parent / ".runtime/node_modules/@lrsinteractive/mcp/server.mjs"
if not SERVER.is_file() or not shutil.which("node"):
    raise SystemExit("Install Node 22+ and the local MCP package as described in integrations/README.md")
LAUNCH = {"command": "node", "args": [str(SERVER)]}
QUERY = {"query": "PDF table extraction"}


async def openai_demo():
    from agents.mcp import MCPServerStdio

    async with MCPServerStdio(name="lrs", params=LAUNCH, client_session_timeout_seconds=60) as server:
        tools = await server.list_tools()
        result = await server.call_tool("lrs_find_tools", QUERY)
        if result.isError:
            raise RuntimeError("LRS discovery failed")
        return tools, result.content[0].text


async def langchain_demo():
    from langchain_mcp_adapters.client import MultiServerMCPClient

    client = MultiServerMCPClient({"lrs": {**LAUNCH, "transport": "stdio"}})
    tools = await client.get_tools()
    finder = next(tool for tool in tools if tool.name == "lrs_find_tools")
    return tools, await finder.ainvoke(QUERY)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("client", choices=["openai", "langchain"])
    demo = openai_demo if parser.parse_args().client == "openai" else langchain_demo
    tools, answer = asyncio.run(demo())
    names = {tool.name for tool in tools}
    if "lrs_document_tables" not in names or "lrs_document_tables" not in str(answer):
        raise RuntimeError("PDF table tool missing from server or search response")
    print(f"{len(names)} tools connected. Local discovery returned lrs_document_tables.")
