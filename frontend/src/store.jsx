import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./context/authSlice";
import profileReducer from "./context/profileSlice";
import employeeReducer from "./context/employeeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    employee: employeeReducer,

  },
});
