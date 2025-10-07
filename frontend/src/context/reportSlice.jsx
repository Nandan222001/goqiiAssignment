import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getReport } from "../api/reportService";

export const fetchReport = createAsyncThunk(
  "report/fetchReport",
  async ({ startDate, endDate, divisions }, { rejectWithValue }) => {
    try {
      const response = await getReport({ startDate, endDate, divisions });
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const reportSlice = createSlice({
  name: "report",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReport.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default reportSlice.reducer;
