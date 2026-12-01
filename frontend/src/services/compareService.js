import api from "./api";

export const compareService = {
  async compare(leftId, rightId) {
    const { data } = await api.get("/compare", {
      params: { left: leftId, right: rightId },
    });
    return data;
  },
};