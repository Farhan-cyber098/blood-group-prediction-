import { apiClient } from "./client";

export async function createPrediction(formData, onUploadProgress) {
  const { data } = await apiClient.post("/predictions", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
  });
  return data;
}
