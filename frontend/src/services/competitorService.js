import api from "./api";

export const competitorService = {
  async list(requestId) {
    const params = requestId ? { request_id: requestId } : {};
    const { data } = await api.get("/competitors", { params });
    return data;
  },
  async get(id) {
    const { data } = await api.get(`/competitors/${id}`);
    return data;
  },
  async remove(id) {
    await api.delete(`/competitors/${id}`);
  },
};