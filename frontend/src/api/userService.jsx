import api from "./axios";


export const getProfile = async () => {
  try {
    const res = await api.get("user.php?action=profile");
    return res.data;
  } catch (error) {
    console.error(error);
    return { success: false, message: error.response?.data?.message || error.message };
  }
};
