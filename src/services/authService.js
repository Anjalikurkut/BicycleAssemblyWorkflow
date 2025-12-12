import axiosClient from "../api/axiosclient";

export const authService = {
  login: (username, password) =>
    axiosClient.post("/Auth/login", { username, password }),
  logout: () => {
    localStorage.removeItem("token");
    return Promise.resolve();
  },
  getCurrentUser: () => {
    const token = localStorage.getItem("token");
    return token ? { token } : null;
  },
  setToken: (token) => {
    localStorage.setItem("token", token);
  },
};
