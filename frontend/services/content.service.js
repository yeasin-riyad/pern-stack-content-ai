
import api from "@/api";

export const generateContent = async (contentData) => {
  const { data } = await api.post("/content/generate", contentData);
  return data;
};
