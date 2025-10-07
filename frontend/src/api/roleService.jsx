import api from "./axios";

export const getRoles = async ({ page = 1, perPage = 10, search = "", sortBy = "", sortOrder = ""}) => {
  try {
      const res = await api.get("roles.php?action=getRoles", {
      params: { page, perPage, search, sortBy, sortOrder },
    });
    console.error("Nandan Singh",res.data);
    
    if (!res.data.success) {
      throw new Error(res.data.message || "Failed to fetch roles");
    }

    // Return the roles array
    return res.data.user; 
  } catch (error) {
    console.error("Error fetching roles:", error);
    throw error;
  }
};
