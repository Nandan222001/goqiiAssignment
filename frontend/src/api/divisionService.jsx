import api from "./axios";

export const getDivisions = async () => {
  try {
    const res = await api.get("division.php?action=getDivisionName");
  // console.error("Nandan Singh",res.data.user);
    return res.data.user; 
  } catch (error) {
    console.error(error);
    return { success: false, message: error.response?.data?.message || error.message };
  }
};
