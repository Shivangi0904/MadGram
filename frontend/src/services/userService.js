import api from "./api";

export const getProfile = async () => {
  const { data } = await api.get("/users/me");
  return data;
};

export const getUsers = async () => {
  const { data } = await api.get("/users");
  return data;
};

export const getUserProfile = async (userId) => {
  const { data } = await api.get(`/users/${userId}`);
  return data;
};

