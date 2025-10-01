// src/context/profileSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getProfile as fetchProfileAPI } from "../api/userService";

// Async thunk to fetch profile
export const fetchProfile = createAsyncThunk(
  "profile/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchProfileAPI();
      console.log("API response in thunk:", res); // <-- DEBUG
      if (!res.success) throw new Error(res.message);
      return res.user;
    } catch (err) {
      console.error("Error in fetchProfile thunk:", err.message); // <-- DEBUG
      return rejectWithValue(err.message);
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearProfile: (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        console.log("fetchProfile pending"); // <-- DEBUG
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        console.log("fetchProfile fulfilled, payload:", action.payload); // <-- DEBUG
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        console.log("fetchProfile rejected, error:", action.payload); // <-- DEBUG
        state.error = action.payload;
        state.loading = false;
      });
  },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
