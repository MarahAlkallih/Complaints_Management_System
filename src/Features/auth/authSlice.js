import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginAdminService } from "./authService.js";

export const login = createAsyncThunk(
  "auth/adminLogin",
  async (data, { rejectWithValue }) => {
    try {
      const result = await loginAdminService(data);
      return result;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "خطأ غير معروف" });
    }
  }
);

const authSlice = createSlice({
  name: "auth",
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
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
.addCase(login.fulfilled, (state, action) => {
  state.loading = false;

  const token = action.payload.token;   // 🔥 صح
  const role = action.payload.role;

  state.token = token;
  state.role = role;
  state.success = true;

  localStorage.setItem("token", token); // 🔥 صار string صحيح
  localStorage.setItem("role", role);
})



      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload?.message || "حدث خطأ";
      });
  },
});

export const { logout, resetStatus } = authSlice.actions;
export default authSlice.reducer;
