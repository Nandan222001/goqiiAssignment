import api from "./axios";

export const getProfile = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return { success: false, message: "No token found" };

    const res = await api.get("user.php?action=profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error(error);
    return { success: false, message: error.response?.data?.message || error.message };
  }
};
