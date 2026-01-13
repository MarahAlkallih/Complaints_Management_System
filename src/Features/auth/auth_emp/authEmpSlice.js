import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginEmpService } from "./authEmpService.js";

export const loginEmp = createAsyncThunk(
  "authEmp/loginEmp",
  async ({ email, password }, { rejectWithValue }) => {
    try {
   const response = await loginEmpService({ email, password });

console.log("📌 EMP LOGIN RESPONSE:", response.data);

return response.data;

    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "خطأ غير معروف" });
    }
  }
);


const authEmpSlice = createSlice({
  name: "auth-emp",
  initialState: {
    user: null,
    token: localStorage.getItem("token") || null,
    role: localStorage.getItem("role") || null,
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      localStorage.removeItem("token");
      localStorage.removeItem("role");
    },
    resetStatus: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginEmp.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
   .addCase(loginEmp.fulfilled, (state, action) => {
     state.loading = false;
   
     const token = action.payload.token;   // 🔥 صح
     const role = action.payload.role;
   
     state.token = token;
     state.role = role;
     state.success = true;
   
     localStorage.setItem("token", token); 
     localStorage.setItem("role", role);
   })
   
      .addCase(loginEmp.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload?.message || "حدث خطأ";
      });
  },
});

export const { logout, resetStatus } = authEmpSlice.actions;
export default authEmpSlice.reducer;
