import api from "./api";

export const onepagerService = {
  async get(reportId) {
    const { data } = await api.get(`/onepager/reports/${reportId}`);
    return data;
  },
};