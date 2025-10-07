import api from "./axios";

export const getReport = async ({ startDate, endDate, divisions }) => {
  try {
    const res = await api.get("report.php?action=generate", {
      params: { startDate, endDate, divisions: divisions.join(",") },
    });

    return res.data.user;
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: error.response?.data?.message || error.message,
    };
  }
};
