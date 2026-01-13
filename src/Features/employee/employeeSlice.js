import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    addEmpService,
    getAllEmpService,
    getEmpService,
    deleteEmpService,
    editEmpService,
    activeEmpService,
    inactiveEmpService
} from "./employeeService"

// ========== Thunks ==========

export const AddEmp = createAsyncThunk(
    "emp/add",
    async (data, { rejectWithValue }) => {
        try {
            const res = await addEmpService(data);
            return res.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);


export const GetAllEmp = createAsyncThunk(
    "emp/getall",
    async (_, { rejectWithValue }) => {
        try {
            const res = await getAllEmpService();
            console.log(res);
            return res;

        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

// جلب موظف واحد
export const GetEmp = createAsyncThunk(
    "emp/getOne",
    async (id, { rejectWithValue }) => {
        try {
            const res = await getEmpService(id);
            console.log(res)
            return res;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);
export const ActiveEmp = createAsyncThunk(
    "emp/activeEmp",
    async (id, { rejectWithValue }) => {
        try {
            const res = await activeEmpService(id);
            return res;
        } catch (error) {
            return rejectWithValue(handleError(error));
        }
    }
);
export const InActiveEmp = createAsyncThunk(
    "emp/inactiveEmp",
    async (id, { rejectWithValue }) => {
        try {
            const res = await inactiveEmpService(id);
            return res;
        } catch (error) {
            return rejectWithValue(handleError(error));
        }
    }
);

export const EditEmp = createAsyncThunk(
    "emp/edit",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await editEmpService(id, data);
            return res.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

// حذف موظف
export const DeleteEmp = createAsyncThunk(
    "emp/delete",
    async (id, { rejectWithValue }) => {
        try {
            const res = await deleteEmpService(id);
            return { id }; // نرجع الـ id ليتم حذفه من المصفوفة
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

// ========== Slice ==========

const empSlice = createSlice({
    name: "employees",
    initialState: {
        employee: null,
        employees: [],
        loading: false,

        addError: null,
        addSuccess: false,

        getError: null,
        getSuccess: false,

        loadEdit: false,
        editError: null,
        editSuccess: false,

        deleteError: null,
        deleteSuccess: false,
        ////////////////////
        loadActive: false,
        activeted: false,
        activeState: false,
        activeMessage: null,
        //////////////////////
        loadinActive: false,
        inactiveted: false,
        inactiveMessage: null,
        inActiveState: false,
    },

    reducers: {
        resetState: (state) => {
            state.addError = null;
            state.addSuccess = false;

            state.getError = null;
            state.getSuccess = false;

            state.editError = null;
            state.editSuccess = false;

            state.deleteError = null;
            state.deleteSuccess = false;

            state.loadActive = false;
            state.activeMessage = null;
            /////////////////////////
            state.loadinActive = false;
            state.inactiveMessage = null;
            state.inActiveState = false;
        }
    },

    extraReducers: (builder) => {
        builder
            // ===================== Add Emp =====================
            .addCase(AddEmp.pending, (state) => {
                state.loading = true;
                state.addSuccess = false;
                state.addError = null;
            })
            .addCase(AddEmp.fulfilled, (state, action) => {
                state.loading = false;
                state.addSuccess = true;
                state.addError = null;

                state.employees.push(action.payload);
            })
            .addCase(AddEmp.rejected, (state, action) => {
                state.loading = false;
                state.addSuccess = false;
                state.addError = action.payload;
            })

            // ===================== Get All =====================
            .addCase(GetAllEmp.pending, (state) => {
                state.loading = true;
                state.getSuccess = false;
                state.getError = null;
            })
            .addCase(GetAllEmp.fulfilled, (state, action) => {
                state.loading = false;
                state.getSuccess = true;
                state.getError = null;
                state.employees = action.payload;
            })
            .addCase(GetAllEmp.rejected, (state, action) => {
                state.loading = false;
                state.getSuccess = false;
                state.getError = action.payload;
            })

            // ===================== Get One =====================
            .addCase(GetEmp.pending, (state) => {
                state.loading = true;
                state.getSuccess = false;
                state.getError = null;
            })
            .addCase(GetEmp.fulfilled, (state, action) => {
                state.loading = false;
                state.getSuccess = true;
                state.getError = null;

                state.employee = action.payload;
            })
            .addCase(GetEmp.rejected, (state, action) => {
                state.loading = false;
                state.getSuccess = false;
                state.getError = action.payload;
            })

            // ===================== Edit Emp =====================
            .addCase(EditEmp.pending, (state) => {
                state.loadEdit = true;
                state.editSuccess = false;
                state.editError = null;
            })
            .addCase(EditEmp.fulfilled, (state, action) => {
                state.loadEdit = false;
                state.editSuccess = true;
                state.editError = null;

                const { id, data } = action.meta.arg;
                const index = state.employees.findIndex(emp => emp.id === id);

                if (index !== -1) {
                    state.employees[index] = {
                        ...state.employees[index],
                        ...data
                    };
                }
            })

            .addCase(EditEmp.rejected, (state, action) => {
                state.loadEdit = false;
                state.editSuccess = false;
                state.editError = action.payload;
            })

            // ===================== Delete Emp =====================
            .addCase(DeleteEmp.pending, (state) => {
                state.loading = true;
                state.deleteSuccess = false;
                state.deleteError = null;
            })
            .addCase(DeleteEmp.fulfilled, (state, action) => {
                state.loading = false;
                state.deleteSuccess = true;

                state.employees = state.employees.filter(
                    (emp) => emp.id !== action.payload.id
                );
            })
            .addCase(DeleteEmp.rejected, (state, action) => {
                state.loading = false;
                state.deleteSuccess = false;
                state.deleteError = action.payload;
            })
            .addCase(ActiveEmp.pending, (state) => {
                //  state.activeted=false;
                state.loadActive = true;
                state.activeMessage = null
            })
            .addCase(ActiveEmp.fulfilled, (state, action) => {
                state.loadActive = false;
                state.activeMessage = action.payload.message;
                state.activeted = action.payload.Government.isActive;
                console.log(state.activeted)

            })
            .addCase(ActiveEmp.rejected, (state, action) => {
                state.loadActive = false;
                state.activeMessage = action.payload;
                // state.activeted=false;
            })
            //===============inActiveted==================
            .addCase(InActiveEmp.pending, (state) => {
                //  state.activeted=false;
                state.loadinActive = true;
                state.inactiveMessage = null
            })
            .addCase(InActiveEmp.fulfilled, (state, action) => {
                state.loadinActive = false;
                state.inactiveMessage = action.payload.message;
                state.inactiveted = action.payload.Government.isActive;
                state.inActiveState = false;
                console.log(state.activeted)

            })
            .addCase(InActiveEmp.rejected, (state, action) => {
                state.loadinActive = false;
                state.inactiveMessage = action.payload;

            })


    }
});

export const { resetState } = empSlice.actions;
export default empSlice.reducer;
