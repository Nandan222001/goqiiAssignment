import api from "./axios";

export const getDashboardData = async () => {
  try {
    const res = await api.get("dashboard.php?action=getDashboardData");
    
    if (!res.data.success) {
      throw new Error(res.data.message || "Failed to fetch roles");
    }
    return res.data.user; 
  } catch (error) {
    console.error("Error fetching roles:", error);
    throw error;
  }
};
