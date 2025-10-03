import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getProfile as fetchProfileAPI } from "../api/userService";

export const fetchProfile = createAsyncThunk(
  "profile/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchProfileAPI();
      console.log("API response in thunk:", res); 
      if (!res.success) throw new Error(res.message);
      return res.user;
    } catch (err) {
      console.error("Error in fetchProfile thunk:", err.message); 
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
        console.log("fetchProfile pending"); 
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        console.log("fetchProfile fulfilled, payload:", action.payload); 
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        console.log("fetchProfile rejected, error:", action.payload); 
        state.error = action.payload;
        state.loading = false;
      });
  },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
