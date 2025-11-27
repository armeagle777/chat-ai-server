// Pseudo-code: depends on the MCP server framework you use.
// Example shape of a tool function:

import { citizenApi } from "../../../services/citizenApi.service.js";

export const getCitizenByPnumTool = {
  name: "get_citizen_by_pnum",
  description: "Fetch citizen info by personal number",
  inputSchema: {
    type: "object",
    properties: {
      pnum: { type: "string" },
    },
    required: ["pnum"],
  },
  handler: async ({ pnum }:{pnum:any}) => {
    const data = await citizenApi.getByPnum({ pnum });
    return data;
  },
};
