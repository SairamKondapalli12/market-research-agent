import api from "./api";

export const chatService = {
  async getConversation(reportId) {
    const { data } = await api.get(`/chat/reports/${reportId}`);
    return data;
  },
  async ask(reportId, question) {
    const { data } = await api.post(`/chat/reports/${reportId}/ask`, { question });
    return data;
  },
};