import { adminClient } from "./client";

export async function loginAdmin(payload) {
  const { data } = await adminClient.post("/login", payload);
  return data;
}

export async function fetchAnalytics() {
  const { data } = await adminClient.get("/analytics");
  return data;
}

export async function fetchDonors(search = "") {
  const { data } = await adminClient.get("/donors", { params: { search } });
  return data;
}

export async function createDonor(payload) {
  const { data } = await adminClient.post("/donors", payload);
  return data;
}

export async function updateDonor(id, payload) {
  const { data } = await adminClient.put(`/donors/${id}`, payload);
  return data;
}

export async function deleteDonor(id) {
  const { data } = await adminClient.delete(`/donors/${id}`);
  return data;
}

export async function fetchPredictionHistory(page = 1, search = "") {
  const { data } = await adminClient.get("/predictions", { params: { page, search } });
  return data;
}
