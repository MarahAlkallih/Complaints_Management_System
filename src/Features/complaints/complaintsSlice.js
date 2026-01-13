
import {
    GetCompsForEmpService,
    GetOneCompForEmpService,
    EditCompService,
    AddNoteService,
    AddInfoService
} from "./complaintsServise"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
export const GetComps = createAsyncThunk(
    "emp/getComps",
    async ({ page = 1, limit = 10 } = {}, { rejectWithValue }) => {
        try {
            const res = await GetCompsForEmpService({ page, limit });
            return res.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error);
        }
    }

)
export const GetComp = createAsyncThunk(
    "emp/getComp",
    async (id, { rejectWithValue }) => {
        try {
            const res = await GetOneCompForEmpService(id);
            return res.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }

)
export const EditComp = createAsyncThunk(
    "emp/editComp",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await EditCompService(id, data);
            return res.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }

)
export const AddNote = createAsyncThunk(
    "emp/addNote",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await AddNoteService(id, data);
            return res.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }

)
export const AddInfo = createAsyncThunk(
    "emp/addInfo",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await AddInfoService(id, data);
            return res;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }

)
const compsSlice = createSlice({
    name: "complaints",
    initialState: {
        complaints: [],
        complaint: null,

        loading: false,
        getSuccess: false,
        error: null,

        // ميتاداتا للصفحات
        total: 0,
        page: 1,
        limit: 10,
        totalPages: 0,

        getLoad: false,
        getOneSuccess: false,
        getOneError: null,

        loadEdit: false,
        editSuccess: false,
        editError: null,

        noteload: false,
        noteSuccess: false,
        noteError: null,

        addload: false,
        addSuccess: false,
        addError: null,

    },
    reducers: {
        resetstate: (state) => {
            state.loading = false;
            state.loadEdit = false;
            state.getLoad = false;
            state.noteload = false;
            state.addError = false;

            state.getSuccess = false;
            state.getOneSuccess = false;
            state.editSuccess = false;
            state.noteSuccess = false;
            state.addSuccess = false;

            state.getOneError = null;
            state.error = null;
            state.editError = null;
            state.noteError = null;
            state.addError = null

        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(GetComps.pending, (state) => {
                console.log("LOADING...");
                state.loading = true;
                state.getSuccess = false;
                state.error = null;
            })
            .addCase(GetComps.fulfilled, (state, action) => {
                state.loading = false;
                state.getSuccess = true;
                state.error = null;

                // البيانات تأتي على شكل { data: [...], total, page, limit, totalPages }
                const payload = action.payload || {};
                state.complaints = payload.data || [];
                state.total = payload.total || 0;
                state.page = payload.page || 1;
                state.limit = payload.limit || 10;
                state.totalPages = payload.totalPages || 0;
            })
            .addCase(GetComps.rejected, (state, action) => {
                state.loading = false;
                state.getSuccess = false;
                state.error = action.payload;
            })
            /////////////////////get one //////////////
            .addCase(GetComp.pending, (state) => {
                console.log("LOADING...");
                state.loading = true;
                state.getSuccess = false;
                state.error = null;
            })
            .addCase(GetComp.fulfilled, (state, action) => {
                state.loading = false;
                state.getSuccess = true;
                state.error = null;

                state.complaint = action.payload;
            })
            .addCase(GetComp.rejected, (state, action) => {
                state.loading = false;
                state.getSuccess = false;
                state.error = action.payload;
            })
            /////////////////////add note //////////////
            .addCase(AddNote.pending, (state) => {
                state.noteload = true;
                state.noteSuccess = false;
                state.noteError = null;
            })
            .addCase(AddNote.fulfilled, (state) => {
                state.noteload = false;
                state.noteSuccess = true;
            })
            .addCase(AddNote.rejected, (state, action) => {
                state.noteload = false;
                state.noteSuccess = false;
                state.noteError = action.payload;
            })
                /////////////////////add note //////////////
            .addCase(AddInfo.pending, (state) => {
                state.addError = true;
                state.addSuccess = false;
                state.addError = null;
            })
            .addCase(AddInfo.fulfilled, (state) => {
                state.addError = false;
                state.addSuccess = true;
            })
            .addCase(AddInfo.rejected, (state, action) => {
                state.addload = false;
           
                state.addError = action.payload;
            })
             /////////////////////edit //////////////
            .addCase(EditComp.pending, (state) => {
                state.loadEdit = true;
                state.editSuccess = false;
                state.editError = null;
            })
            .addCase(EditComp.fulfilled, (state) => {
                state.loadEdit = false;
                state.editSuccess = true;
            })
            .addCase(EditComp.rejected, (state, action) => {
                state.loadEdit = false;
               
                state.editError = action.payload;
            })

    }}

)
export const { resetstate } = compsSlice.actions;
export default compsSlice.reducer;
