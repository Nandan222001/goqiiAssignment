import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { 
  getTechnologies as fetchTechnologiesAPI, 
  createTechnology as createTechnologyAPI, 
  updateTechnology as updateTechnologyAPI, 
  deleteTechnology as deleteTechnologyAPI 
} from "../api/technologyService";

export const fetchTechnologies = createAsyncThunk(
  "technology/fetchTechnologies",
  async ({ page, perPage, search, sortBy, sortOrder, filter }, { rejectWithValue }) => {
    try {
      const res = await fetchTechnologiesAPI({ page, perPage, search, sortBy, sortOrder, filter });
      if (!res.success) throw new Error(res.message);
      return res;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addTechnology = createAsyncThunk(
  "technology/addTechnology",
  async (technologyData, { rejectWithValue }) => {
    try {
      const res = await createTechnologyAPI(technologyData);
      if (!res.success) throw new Error(res.message);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateTechnology = createAsyncThunk(
  "technology/updateTechnology",
  async (technologyData, { rejectWithValue }) => {
    try {
      const res = await updateTechnologyAPI(technologyData);
      if (!res.success) throw new Error(res.message);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteTechnology = createAsyncThunk(
  "technology/deleteTechnology",
  async (id, { rejectWithValue }) => {
    try {
      const res = await deleteTechnologyAPI(id);
      if (!res.success) throw new Error(res.message);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const technologySlice = createSlice({
  name: "technology",
  initialState: {
    list: [],
    total: 0,
    loading: false,
    error: null,
    currentPage: 1,
    perPage: 5,
    search: "",
    sortBy: "",
    sortOrder: "",
    filter: "",
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setSort: (state, action) => {
      state.sortBy = action.payload.key;
      state.sortOrder = action.payload.order;
    },
    setStatusFilter: (state, action) => {
      state.filter = action.payload;
    },
    setPerPage: (state, action) => { state.perPage = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTechnologies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTechnologies.fulfilled, (state, action) => {
        state.list = action.payload.user.technologies;
        state.total = action.payload.total;
        state.loading = false;
      })
      .addCase(fetchTechnologies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addTechnology.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTechnology.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
        state.total += 1;
        state.loading = false;
      })
      .addCase(addTechnology.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateTechnology.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTechnology.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload  ;
        state.list = state.list.map((tech) =>
          tech.id === updated.id ? updated : tech
        );
      })
      .addCase(updateTechnology.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteTechnology.fulfilled, (state, action) => {
        state.list = state.list.filter(tech => tech.id !== action.payload.id);
        state.total -= 1;
        state.loading = false;
      });
  },
});

export const { setSearch, setCurrentPage, setSort, setStatusFilter, setPerPage } = technologySlice.actions;
export default technologySlice.reducer;