import api from "./axios";

export const getTechnologies = async ({ page = 1, perPage = 10, search = "", sortBy = "", sortOrder = "", statusFilter = "" }) => {
  try {
    const res = await api.get("technologies.php?action=getTechnologies", {
      params: { page, perPage, search, sortBy, sortOrder, statusFilter },
    });
    return res.data;
  } catch (error) {
    return { success: false, message: error.response?.data?.message || error.message };
  }
};

export const createTechnology = async (technologyData) => {
  try {
    const res = await api.post("technologies.php?action=createTechnology", technologyData);
    return res.data.user;
  } catch (err) {
    return { success: false, message: err.response?.data?.message || err.message };
  }
};

export const updateTechnology = async (technologyData) => {
  try {
    const res = await api.post("technologies.php?action=updateTechnology", technologyData);
    return res.data.user;
  } catch (err) {
    return { success: false, message: err.response?.data?.message || err.message };
  }
};

export const deleteTechnology = async (id) => {
  try {
    const res = await api.post("technologies.php?action=deleteTechnology", { id });
        console.error("Delete action payload:", res.data.user);

    return res.data.user;
  } catch (err) {
    return { success: false, message: err.response?.data?.message || err.message };
  }
};