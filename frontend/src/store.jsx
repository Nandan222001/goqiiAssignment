import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./context/authSlice";
import profileReducer from "./context/profileSlice";
import employeeReducer from "./context/employeeSlice";
import roleReducer  from "./context/roleSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    employee: employeeReducer,
    role: roleReducer,
  },
});
