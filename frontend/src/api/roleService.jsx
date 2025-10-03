import api from "./axios";

export const getRoles = async () => {
  try {
    const res = await api.get("roles.php?action=getRoles");
    if (!res.data.success) {
      throw new Error(res.data.message || "Failed to fetch roles");
    }
    return res.data.user; 
  } catch (error) {
    console.error("Error fetching roles:", error);
    throw error;
  }
};
