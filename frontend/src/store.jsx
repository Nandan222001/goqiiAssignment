import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./context/authSlice";
import profileReducer from "./context/profileSlice";
import employeeReducer from "./context/employeeSlice";
import roleReducer  from "./context/roleSlice";
import dashboardReducer  from "./context/dashboardSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    employee: employeeReducer,
    role: roleReducer,
    dashboard : dashboardReducer,
  },
});
