import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getDivisions } from "../api/divisionService";

export const fetchDivisions = createAsyncThunk(
  "divisions/fetchDivisions",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getDivisions();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const divisionSlice = createSlice({
  name: "divisions",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDivisions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDivisions.fulfilled, (state, action) => {

        state.list = action.payload;
        state.loading = false;
      })
      .addCase(fetchDivisions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default divisionSlice.reducer;
