import ApiClient from "../services/ApiClient";

export const login = async (email, password) => {
  const response = await ApiClient.post("/api/auth/login", {
    email,
    password
  });

  localStorage.setItem("token", response.data.token);
  localStorage.setItem("role", response.data.role);

  localStorage.setItem("userEmail", email);

  return response.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};