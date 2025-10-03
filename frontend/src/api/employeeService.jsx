import api from "./axios";

export const getEmployees = async ({ page = 1, perPage = 10, search = "", sortBy = "", sortOrder = "", roleFilter = "" }) => {
  try {
    const res = await api.get("employees.php?action=getEmployees", {
      params: { page, perPage, search, sortBy, sortOrder, roleFilter },
    });
    return res.data;
  } catch (error) {
    console.error(error);
    return { success: false, message: error.response?.data?.message || error.message };
  }
};

export const createEmployee = async (employeeData) => {
  try {
    const res = await api.post("employees.php?action=createEmployee", employeeData);
    // console.log("added",res);
    return res.user;
  } catch (err) {
    return { success: false, message: err.response?.data?.message || err.message };
  }
};

