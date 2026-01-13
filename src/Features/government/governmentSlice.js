import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    addGovService,
    getAllGovService,
    getGovService,
    deleteGovService,
    editGovService,
    getEmpGovService,
    activeGovService,
    inactiveGovService,
    getActiveGovService,
    getInActiveGovService
} from "./governmentService"
import { handleError } from "../../components/Utilies/ErrorHandeler";

// ========== Thunks ==========

export const AddGov = createAsyncThunk(
  "gov/add",
  async (data, { rejectWithValue }) => { 
    try {
      const res = await addGovService(data);
      return res; 
    } catch (error) {
      console.log(error);
      return rejectWithValue(handleError(error));
    }
  }
);




export const GetAllGov = createAsyncThunk(
  "gov/getall",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllGovService();
      return res.data;
    } catch (error) {
      return rejectWithValue(handleError(error));
    }
  }
);


export const GetGov = createAsyncThunk(
    "gov/getOne",
    async (id, { rejectWithValue }) => {
        try {
            const res = await getGovService(id);
           
            return res; 
        } catch (error) {
            return rejectWithValue(handleError(error));
        }
    }
);
export const GetActiveGov = createAsyncThunk(
  "gov/getActiveGovs",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getActiveGovService(); 
      return res; 
    } catch (error) {
      return rejectWithValue(handleError(error));
    }
  }
);
export const GetInActiveGov = createAsyncThunk(
  "gov/getInActiveGovs",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getInActiveGovService();
      return res; // ← المصفوفة مباشرة
    } catch (error) {
      return rejectWithValue(handleError(error));
    }
  }
);


export const GetEmpGov = createAsyncThunk(
    "gov/getEmpGov",
    async (id, { rejectWithValue }) => {
        try {
            const res = await getEmpGovService(id);
           
            return res; 
        } catch (error) {
            return rejectWithValue(handleError(error));
        }
    }
);
export const ActiveGov = createAsyncThunk(
    "gov/activeGov",
    async (id, { rejectWithValue }) => {
        try {
            const res = await activeGovService(id);
           return res; 
        } catch (error) {
            return rejectWithValue(handleError(error));
        }
    }
);
export const InActiveGov = createAsyncThunk(
    "gov/inactiveGov",
    async (id, { rejectWithValue }) => {
        try {
            const res = await inactiveGovService(id);
           return res; 
        } catch (error) {
            return rejectWithValue(handleError(error));
        }
    }
);
export const EditGov = createAsyncThunk(
    "emp/edit",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await editGovService(id, data);
            return res; 
        } catch (error) {
            console.log(error)
            return rejectWithValue(handleError(error.message));
        }
    }
);


export const DeleteGov = createAsyncThunk(
    "gov/delete",
    async (id, { rejectWithValue }) => {
        try {
            const res = await deleteGovService(id);
            return { id }; 
        } catch (error) {
            return rejectWithValue(handleError(error));
        }
    }
);

// ========== Slice ==========

const govSlice = createSlice({
    name: "government",
    initialState: {
        government: null,
        governments: [],
        activeGovs:[],
        inactiveGovs:[],
        emps:[],
        loading: false,

        addError: null,
        addSuccess: false,

        getError: null,
        getSuccess: false,

        editError: null,
        editSuccess: false,

        deleteError: null,
        deleteSuccess: false,
         
        loadActive:false,
        activeted:false,
        activeState:false,
        activeMessage:null,
        //////////////////////
        loadinActive:false,
        inactiveted:false,
        inactiveMessage:null,
        inActiveState:false,
       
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

            state.loadActive=false;
            state.activeMessage=null;
            /////////////////////////
            state.loadinActive=false;
            state.inactiveMessage=null;
            state.inActiveState=false;
            
        }
    },

    extraReducers: (builder) => {
        builder
        
            .addCase(AddGov.pending, (state) => {
                state.loading = true;
                state.addSuccess = false;
                state.addError = null;
            })
            .addCase(AddGov.fulfilled, (state, action) => {
                state.loading = false;
                state.addSuccess = true;
                state.addError = null;

                state.governments.push(action.payload);
            })
            .addCase(AddGov.rejected, (state, action) => {
                state.loading = false;
                state.addSuccess = false;
                state.addError = action.payload;
            })

            // ===================== Get All =====================
            .addCase(GetAllGov.pending, (state) => {
                state.loading = true;
                state.getSuccess = false;
                state.getError = null;
            })
            .addCase(GetAllGov.fulfilled, (state, action) => {
                state.loading = false;
                state.getSuccess = true;
                state.getError = null;

                state.governments = action.payload;
            })
            .addCase(GetAllGov.rejected, (state, action) => {
                state.loading = false;
                state.getSuccess = false;
                state.getError = action.payload;
            })
            // ===================== filter =====================
            .addCase(GetActiveGov.pending, (state) => {
                state.loading = true;
                state.getSuccess = false;
                state.getError = null;
            })
            .addCase(GetActiveGov.fulfilled, (state, action) => {
                state.loading = false;
                state.getSuccess = true;
                state.getError = null;

                state.activeGovs = action.payload;
            })
            .addCase(GetActiveGov.rejected, (state, action) => {
                state.loading = false;
                state.getSuccess = false;
                state.getError = action.payload;
            })
                  // ===================== filter =====================
            .addCase(GetInActiveGov.pending, (state) => {
                state.loading = true;
                state.getSuccess = false;
                state.getError = null;
            })
            .addCase(GetInActiveGov.fulfilled, (state, action) => {
                state.loading = false;
                state.getSuccess = true;
                state.getError = null;

                state.inactiveGovs = action.payload;
            })
            .addCase(GetInActiveGov.rejected, (state, action) => {
                state.loading = false;
                state.getSuccess = false;
                state.getError = action.payload;
            })

            // ===================== Get One =====================
            .addCase(GetGov.pending, (state) => {
                state.loading = true;
                state.getSuccess = false;
                state.getError = null;
            })
            .addCase(GetGov.fulfilled, (state, action) => {
                console.log("Payload from GetGov:", action.payload);
                state.loading = false;
                state.getSuccess = true;
                state.getError = null;

                state.government = action.payload;
            })
            .addCase(GetGov.rejected, (state, action) => {
                state.loading = false;
                state.getSuccess = false;
                state.getError = action.payload;
            })
            //=====================GetEmp==========================
            .addCase(GetEmpGov.pending,(state)=>{
                state.getSuccess=false;
                state.loading=true
            })
            .addCase(GetEmpGov.fulfilled, (state, action) => {
                state.loading = false;
                state.getSuccess = true;
                state.getError = null;

                state.emps = action.payload;
            })
            .addCase(GetEmpGov.rejected, (state, action) => {
                state.loading = false;
                state.getSuccess = false;
                state.getError = action.payload;
            })

            // ===================== Edit Emp =====================
            .addCase(EditGov.pending, (state) => {
                console.log("EDIT PENDING");
                state.loading = true;
                state.editSuccess = false;
                state.editError = null;
            })
            .addCase(EditGov.fulfilled, (state, action) => {
                console.log("EDIT FULFILLED, payload:", action.payload);
                state.loading = false;
                state.editSuccess = true;
                state.editError = null;

                // قد لا ترجع الـ API بيانات محدثة، لذا نتأكد أولاً من وجود payload و id
                if (action.payload && action.payload.id) {
                    const index = state.governments.findIndex(
                        (gov) => gov.id === action.payload.id
                    );
                    if (index !== -1) {
                        state.governments[index] = action.payload;
                    }
                }
            })
            .addCase(EditGov.rejected, (state, action) => {
                console.log("EDIT REJECTED:", action.payload);
                state.loading = false;
                state.editSuccess = false;
                state.editError = action.payload;
            })

            // ===================== Delete Emp =====================
            .addCase(DeleteGov.pending, (state) => {
                state.loading = true;
                state.deleteSuccess = false;
                state.deleteError = null;
            })
            .addCase(DeleteGov.fulfilled, (state, action) => {
                state.loading = false;
                state.deleteSuccess = true;

                state.governments = state.governments.filter(
                    (emp) => emp.id !== action.payload.id
                );
            })
            .addCase(DeleteGov.rejected, (state, action) => {
                state.loading = false;
                state.deleteSuccess = false;
                state.deleteError = action.payload;
            })
             //===============Activeted==================
              .addCase(ActiveGov.pending,(state)=>{
              //  state.activeted=false;
                state.loadActive=true;
                state.activeMessage=null
            })
            .addCase(ActiveGov.fulfilled, (state, action) => {
                state.loadActive = false;
                state.activeMessage = action.payload.message;
                state.activeted=action.payload.Government.isActive;
                console.log(state.activeted)
              
            })
            .addCase(ActiveGov.rejected, (state, action) => {
                state.loadActive = false;
                state.activeMessage = action.payload;
               // state.activeted=false;
            })
             //===============inActiveted==================
              .addCase(InActiveGov.pending,(state)=>{
              //  state.activeted=false;
                state.loadinActive=true;
                state.inactiveMessage=null
            })
            .addCase(InActiveGov.fulfilled, (state, action) => {
                state.loadinActive = false;
                state.inactiveMessage = action.payload.message;
                state.inactiveted=action.payload.Government.isActive;
                state.inActiveState=false;
                console.log(state.activeted)
              
            })
            .addCase(InActiveGov.rejected, (state, action) => {
                state.loadinActive = false;
                state.inactiveMessage = action.payload;
              
            })
    }
});

export const { resetState } = govSlice.actions;
export default govSlice.reducer;
