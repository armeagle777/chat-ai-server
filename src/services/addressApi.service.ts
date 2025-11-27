import http from "../utils/httpClient.js";

export const addressApi = {
  async getAddress(filters: any) {
    const { pnum } = filters;
    const res = await http.post("/address/by-pnum", { pnum });
    return res.data;
  },
};
