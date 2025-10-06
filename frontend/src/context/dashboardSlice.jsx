import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getDashboardData } from "../api/dashboardService"; 

export const fetchDashboardData = createAsyncThunk(
  "dashboard/fetchDashboardData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getDashboardData(); 
      return response;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch dashboard data.");
    }
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    summary: null, 
    loading: false,
    error: null,
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.summary = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.summary = null; 
      });
  },
});

export default dashboardSlice.reducer;
