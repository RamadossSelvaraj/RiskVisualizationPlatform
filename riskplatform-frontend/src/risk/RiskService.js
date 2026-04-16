import ApiClient from "../services/ApiClient";

export const getAllRisks = async () => {
  const response = await ApiClient.get("/api/risks");
  return response.data;
};
