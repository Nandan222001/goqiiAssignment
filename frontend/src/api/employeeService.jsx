import api from "./axios";

export const getEmployees = async ({ page = 1, perPage = 10, search = "" }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return { success: false, message: "No token found" };

    const res = await api.get(`employees.php`, {
      params: { page, perPage, search },
      headers: { Authorization: `Bearer ${token}` },
    });

    return res.data;
  } catch (error) {
    console.error(error);
    return { success: false, message: error.response?.data?.message || error.message };
  }
};

export const createEmployee = async (employeeData) => {
  try {
    const token = localStorage.getItem("token");
    const res = await api.post("employee.php", employeeData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    return { success: false, message: err.response?.data?.message || err.message };
  }
};
