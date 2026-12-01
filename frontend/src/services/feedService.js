import api from "./api";

export const feedService = {
  async list({ event_type, company, min_significance, limit } = {}) {
    const params = {};
    if (event_type) params.event_type = event_type;
    if (company) params.company = company;
    if (min_significance) params.min_significance = min_significance;
    if (limit) params.limit = limit;
    const { data } = await api.get("/feed", { params });
    return data;
  },
};