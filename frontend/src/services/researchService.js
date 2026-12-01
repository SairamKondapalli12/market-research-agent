import api from "./api";

export const researchService = {
  async create(payload) {
    const { data } = await api.post("/research", payload);
    return data;
  },
  async list() {
    const { data } = await api.get("/research");
    return data;
  },
  async get(id) {
    const { data } = await api.get(`/research/${id}`);
    return data;
  },
  async remove(id) {
    await api.delete(`/research/${id}`);
  },
  async retry(id) {
    const { data } = await api.post(`/research/${id}/retry`);
    return data;
  },
};