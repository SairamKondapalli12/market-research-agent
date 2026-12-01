import api from "./api";

export const authService = {
  async register({ email, password, confirm_password, full_name }) {
    const { data } = await api.post("/auth/register", {
      email,
      password,
      confirm_password,
      full_name,
    });
    return data;
  },

  async login({ email, password }) {
    const { data } = await api.post("/auth/login-json", { email, password });
    return data;
  },

  async me() {
    const { data } = await api.get("/auth/me");
    return data;
  },

  async refresh(refresh_token) {
    const { data } = await api.post(
      `/auth/refresh?refresh_token=${encodeURIComponent(refresh_token)}`
    );
    return data;
  },

  logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
    }
  },

  isAuthenticated() {
    if (typeof window === "undefined") return false;
    return Boolean(localStorage.getItem("access_token"));
  },
};