import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getEmployees as fetchEmployeesAPI, createEmployee as createEmployeeAPI , updateEmployee as updateEmployeeAPI, deleteEmployee as deleteEmployeeAPI} from "../api/employeeService";

// Async thunk to fetch employees
export const fetchEmployees = createAsyncThunk(
  "employee/fetchEmployees",
  async ({ page, perPage, search, sortBy, sortOrder, roleFilter}, { rejectWithValue }) => {
    try {
      const res = await fetchEmployeesAPI({ page, perPage, search, sortBy, sortOrder, roleFilter});
      if (!res.success) throw new Error(res.message);
      return res;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Async thunk to add employee
export const addEmployee = createAsyncThunk(
  "employee/addEmployee",
  async (employeeData, { rejectWithValue }) => {
    try {
      const res = await createEmployeeAPI(employeeData);
      if (!res.success) throw new Error(res.message);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

//Asunc Thunk for updating the employee
export const updateEmployee = createAsyncThunk(
  "employee/updateEmployee",
  async (employeeData , {rejectWithValue}) => {
    try {
      const res = await updateEmployeeAPI(employeeData);
      if (!res.success) throw new Error(res.message);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
)

//Asunc Thunk for updating the employee
export const deleteEmployee = createAsyncThunk(
  "employee/deleteEmployee",
  async (id , {rejectWithValue}) => {
    try {
      const res = await deleteEmployeeAPI(id);
      if (!res.success) throw new Error(res.message);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
)

const employeeSlice = createSlice({
  name: "employee",
  initialState: {
    list: [],
    total: 0,
    loading: false,
    error: null,
    currentPage: 1,
    perPage: 5,
    search: "",
    sortBy : "",
    sortOrder : "",
    roleFilter : "",
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setSort : (state,action) => {
      state.sortBy = action.payload.key,
      state.sortOrder  = action.payload.order;
    },
    setRoleFilter : (state,action) => {
      state.roleFilter = action.payload;
    },
    setPerPage: (state, action) => { state.perPage = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.list = action.payload.data;
        state.total = action.payload.total;
        state.loading = false;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      //add EmployeeWill Start from here
      .addCase(addEmployee.fulfilled, (state, action) => {
        state.list.unshift(action.payload); 
        state.total += 1;
        state.loading = false;
      })
      .addCase(addEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // updateEmployee
      .addCase(updateEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload;
        state.list = state.list.map((emp) =>
          emp.id === updated.id ? updated : emp
        );
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //deleteEmployee Cases
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter(emp => emp.id !== action.payload);
        state.total -= 1;
        state.loading = false;
      });
  },
});

export const { setSearch, setCurrentPage, setSort, setRoleFilter,setPerPage} = employeeSlice.actions;
export default employeeSlice.reducer;
