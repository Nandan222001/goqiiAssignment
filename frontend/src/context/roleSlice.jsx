import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getRoles } from "../api/roleService"; // make sure path is correct

// ✅ Fetch roles with params (pagination, search, sorting)
export const fetchRoles = createAsyncThunk(
  "roles/fetchRoles",
  async ({ page, perPage, search, sortBy, sortOrder }, { rejectWithValue }) => {
    try {
      const response = await getRoles({
        page,
        perPage,
        search,
        sortBy,
        sortOrder,
      });
      return response; // should return { data, total }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const roleSlice = createSlice({
  name: "roles",
  initialState: {
    list: [],
    total: 0,
    currentPage: 1,
    perPage: 10,
    search: "",
    sortBy: "id",
    sortOrder: "asc",
    loading: false,
    error: null,
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setPerPage: (state, action) => {
      state.perPage = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRoles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRoles.fulfilled, (state, action) => {
        console.log("Nanan Slice Test",action.payload);
        state.list = action.payload || [];
        state.total = action.payload.total || 0;
        state.loading = false;
      })
      .addCase(fetchRoles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSearch,
  setCurrentPage,
  setPerPage,
  setSortBy,
  setSortOrder,
} = roleSlice.actions;

export default roleSlice.reducer;
