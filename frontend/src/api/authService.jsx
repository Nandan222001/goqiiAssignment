import api from "./axios";

// Login
export async function login(email, password) {
  try {
    const res = await api.post("auth.php?action=login", { email, password });
    return res.data;
  } catch (err) {
    return { success: false, message: err.response?.data?.message || err.message };
  }
}

// Signup
export async function signup(name, email, password, mobile_number) {
  try {
    const res = await api.post("auth.php?action=signup", { name, email, password, mobile_number });
    return res.data;
  } catch (err) {
    return { success: false, message: err.response?.data?.message || err.message };
  }
}

// Logout
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
