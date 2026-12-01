import api from "./api";

export const diffService = {
  async getForReport(reportId) {
    const { data } = await api.get(`/diffs/reports/${reportId}`);
    return data;
  },
};