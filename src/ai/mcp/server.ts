import { getCitizenByPnumTool } from "./tools/citizen.tool.js";
import { getAddressTool } from "./tools/address.tool.js";

const tools = [getCitizenByPnumTool, getAddressTool];

// Then you expose tools via MCP protocol over stdio or TCP.
// The LLM (through MCP client) will call these tools when needed.
