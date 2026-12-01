import api from "./api";

export const activityService = {
  async list({ limit = 50 } = {}) {
    const params = { limit };
    const { data } = await api.get("/activity", { params });
    return data;
  },
};