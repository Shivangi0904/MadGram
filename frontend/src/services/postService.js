import api from "./api";

export const getPosts = async () => {
  const { data } = await api.get("/posts");
  return data;
};

export const createPost = async (payload) => {
  const formData = new FormData();

  if (payload.content) {
    formData.append("content", payload.content);
  }

  if (payload.image) {
    formData.append("image", payload.image);
  }

  const { data } = await api.post("/posts", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};

export const deletePost = async (postId) => {
  const { data } = await api.delete(`/posts/${postId}`);
  return data;
};

export const toggleLike = async (postId) => {
  const { data } = await api.post(`/posts/${postId}/like`);
  return data;
};

export const addComment = async (postId, payload) => {
  const { data } = await api.post(`/posts/${postId}/comment`, payload);
  return data;
};

