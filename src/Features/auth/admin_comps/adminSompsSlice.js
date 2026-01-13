import {
  GetCompsForAdminService,
  GetVersionService,
  GetOneCompService,
  BackupService,
} from "./adminCompsService";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// ========== Thunks ==========

// جلب جميع الشكاوى للـ admin مع page و limit
export const GetAdminComps = createAsyncThunk(
  "adminComps/getAll",
  async ({ page = 1, limit = 10 } = {}, { rejectWithValue }) => {
    try {
      const res = await GetCompsForAdminService({ page, limit });
      return res.data; // { data, total, page, limit, totalPages }
    } catch (error) {
      return rejectWithValue(error.response?.data || error);
    }
  }
);

// جلب شكوى واحدة بالتفصيل للـ admin
export const GetAdminComp = createAsyncThunk(
  "adminComps/getOne",
  async (id, { rejectWithValue }) => {
    try {
      const res = await GetOneCompService(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error);
    }
  }
);

// جلب جميع النسخ (الـ versions) لشكوى معيّنة
export const GetCompVersions = createAsyncThunk(
  "adminComps/getVersions",
  async (id, { rejectWithValue }) => {
    try {
      const res = await GetVersionService(id);
      return res.data; // نفترض أنها { data: [...] } أو مصفوفة مباشرة
    } catch (error) {
      return rejectWithValue(error.response?.data || error);
    }
  }
);

// تنفيذ عملية النسخ الاحتياطي (backup)
export const RunBackup = createAsyncThunk(
  "adminComps/backup",
  async (_, { rejectWithValue }) => {
    try {
      const res = await BackupService();
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error);
    }
  }
);

// ========== Slice ==========

const adminCompsSlice = createSlice({
  name: "adminComps",
  initialState: {
    // بيانات الشكاوى
    comps: [],
    comp: null,
    versions: [],
    backupResult: null,

    // حالات جلب جميع الشكاوى
    compLoad: false,
    compSuccess: false,
    compError: null,

    // حالات جلب شكوى واحدة
    compOneLoad: false,
    compOneSuccess: false,
    compOneError: null,

    // حالات جلب النسخ
    versionsLoad: false,
    versionsSuccess: false,
    versionsError: null,

    // حالات النسخ الاحتياطي
    backupLoad: false,
    backupSuccess: false,
    backupError: null,

    // ميتاداتا للصفحات
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  },
  reducers: {
    resetAdminCompsState: (state) => {
      state.compLoad = false;
      state.compSuccess = false;
      state.compError = null;

      state.compOneLoad = false;
      state.compOneSuccess = false;
      state.compOneError = null;

      state.versionsLoad = false;
      state.versionsSuccess = false;
      state.versionsError = null;

      state.backupLoad = false;
      state.backupSuccess = false;
      state.backupError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ===== GetAdminComps =====
      .addCase(GetAdminComps.pending, (state) => {
        state.compLoad = true;
        state.compSuccess = false;
        state.compError = null;
      })
      .addCase(GetAdminComps.fulfilled, (state, action) => {
        state.compLoad = false;
        state.compSuccess = true;
        state.compError = null;

        const payload = action.payload || {};
        state.comps = payload.data || [];
        state.total = payload.total || 0;
        state.page = payload.page || 1;
        state.limit = payload.limit || 10;
        state.totalPages = payload.totalPages || 0;
      })
      .addCase(GetAdminComps.rejected, (state, action) => {
        state.compLoad = false;
        state.compSuccess = false;
        state.compError = action.payload;
      })

      // ===== GetAdminComp =====
      .addCase(GetAdminComp.pending, (state) => {
        state.compOneLoad = true;
        state.compOneSuccess = false;
        state.compOneError = null;
      })
      .addCase(GetAdminComp.fulfilled, (state, action) => {
        state.compOneLoad = false;
        state.compOneSuccess = true;
        state.compOneError = null;
        state.comp = action.payload;
      })
      .addCase(GetAdminComp.rejected, (state, action) => {
        state.compOneLoad = false;
        state.compOneSuccess = false;
        state.compOneError = action.payload;
      })

      // ===== GetCompVersions =====
      .addCase(GetCompVersions.pending, (state) => {
        state.versionsLoad = true;
        state.versionsSuccess = false;
        state.versionsError = null;
      })
      .addCase(GetCompVersions.fulfilled, (state, action) => {
        state.versionsLoad = false;
        state.versionsSuccess = true;
        state.versionsError = null;

        const payload = action.payload;
        // إذا كانت البيانات على شكل { data: [...] }
        state.versions = Array.isArray(payload)
          ? payload
          : payload?.data || [];
      })
      .addCase(GetCompVersions.rejected, (state, action) => {
        state.versionsLoad = false;
        state.versionsSuccess = false;
        state.versionsError = action.payload;
      })

      // ===== RunBackup =====
      .addCase(RunBackup.pending, (state) => {
        state.backupLoad = true;
        state.backupSuccess = false;
        state.backupError = null;
      })
      .addCase(RunBackup.fulfilled, (state, action) => {
        state.backupLoad = false;
        state.backupSuccess = true;
        state.backupError = null;
        state.backupResult = action.payload;
      })
      .addCase(RunBackup.rejected, (state, action) => {
        state.backupLoad = false;
        state.backupSuccess = false;
        state.backupError = action.payload;
      });
  },
});

export const { resetAdminCompsState } = adminCompsSlice.actions;
export default adminCompsSlice.reducer;
