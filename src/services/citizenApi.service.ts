import http from '../utils/httpClient.js';

export const citizenApi = {
  async getByNameAndBirth(filters: any) {
    // You customize mapping filters → API shape
    const { first_name, last_name, birth_date } = filters;
    // console.log('????########filters', filters);
    const res = await http.post('/citizen/search', {
      first_name,
      last_name,
      birth_date,
    });
    return res.data;
  },

  async getByPnum(filters: any) {
    const { pnum } = filters;
    const res = await http.post('/citizen/by-pnum', { pnum });
    return res.data;
  },
};
