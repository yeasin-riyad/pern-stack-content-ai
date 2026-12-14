
import api from "@/api";

export const generateContent = async (contentData) => {
  const { data } = await api.post("/content/generate", contentData);
  return data;
};

export const getMyContent = async (params = {}) => {
  const { data } = await api.get("/content/my-content", {
    params,
  });

  return data;
};
