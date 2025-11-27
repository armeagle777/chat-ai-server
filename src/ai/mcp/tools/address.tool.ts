// TODO this is the copy of citizen tool, modify and create address tool

import { citizenApi } from "../../../services/citizenApi.service.js";

export const getAddressTool = {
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