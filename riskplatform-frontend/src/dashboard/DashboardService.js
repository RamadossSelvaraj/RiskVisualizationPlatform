import ApiClient from "../services/ApiClient";

export const getDashboardSummary = async () => {
  const response = await ApiClient.get("/api/dashboard/summary");
  return response.data;
};