import api from "./api";

export const watchlistService = {
  async list() {
    const { data } = await api.get("/watchlist");
    return data;
  },
  async add(payload) {
    const { data } = await api.post("/watchlist", payload);
    return data;
  },
  async update(id, payload) {
    const { data } = await api.patch(`/watchlist/${id}`, payload);
    return data;
  },
  async remove(id) {
    await api.delete(`/watchlist/${id}`);
  },
};