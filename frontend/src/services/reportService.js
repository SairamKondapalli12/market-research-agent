import api from "./api";

export const reportService = {
  async list() {
    const { data } = await api.get("/reports");
    return data;
  },
  async get(id) {
    const { data } = await api.get(`/reports/${id}`);
    return data;
  },
  async exportMarkdown(id) {
    const { data } = await api.get(`/reports/${id}/export/markdown`);
    return data;
  },
};