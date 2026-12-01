import api from "./api";

export const scheduleService = {
  async list() {
    const { data } = await api.get("/schedules");
    return data;
  },
  async create(payload) {
    const { data } = await api.post("/schedules", payload);
    return data;
  },
  async update(id, payload) {
    const { data } = await api.patch(`/schedules/${id}`, payload);
    return data;
  },
  async remove(id) {
    await api.delete(`/schedules/${id}`);
  },
};