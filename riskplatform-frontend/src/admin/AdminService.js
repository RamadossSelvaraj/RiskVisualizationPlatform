import ApiClient from "../services/ApiClient";

export const getAllUsers = async () => {
  const response = await ApiClient.get("/api/admin/users");
  return response.data;
};

export const createUser = async (user) => {
  const response = await ApiClient.post("/api/admin/users", user);
  return response.data;
};

export const deleteUser = async (id) => {
  await ApiClient.delete(`/api/admin/users/${id}`);
};