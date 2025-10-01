import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { login as loginAPI, signup as signupAPI } from "../api/authService";

// Async thunk for login
export const login = createAsyncThunk(
  "auth/login",
  async ({ identifier, password }, { rejectWithValue }) => {
    try {
      const res = await loginAPI(identifier, password);
      if (!res.success) throw new Error(res.message);
      return res; // user + token
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Async thunk for signup (already added before)
export const signup = createAsyncThunk(
  "auth/signup",
  async ({ name, email, password, mobile }, { rejectWithValue }) => {
    try {
      const res = await signupAPI(name, email, password, mobile);
      if (!res.success) throw new Error(res.message);
      return res;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })

      // Signup
      .addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Signup failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
