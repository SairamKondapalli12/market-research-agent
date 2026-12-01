import api from "./api";

export const adminService = {
  async overview() {
    const { data } = await api.get("/admin/overview");
    return data;
  },
  async systemHealth() {
    const { data } = await api.get("/admin/system");
    return data;
  },
  async listUsers() {
    const { data } = await api.get("/admin/users");
    return data;
  },
  async deleteUser(id) {
    await api.delete(`/admin/users/${id}`);
  },
  async toggleActive(id) {
    const { data } = await api.patch(`/admin/users/${id}/toggle-active`);
    return data;
  },
};