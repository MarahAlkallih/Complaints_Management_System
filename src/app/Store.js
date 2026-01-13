import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../Features/auth/authSlice";
import authEmpSlice from "../Features/auth/auth_emp/authEmpSlice";
import employeeSlice from "../Features/employee/employeeSlice";
import govSlice from "../Features/government/governmentSlice"
import LogsSlice from "../Features/logs/logsSlice"
import compsSlice from "../Features/complaints/complaintsSlice"
import adminCompsSlice from "../Features/auth/admin_comps/adminSompsSlice"
export const store = configureStore({
    reducer: {
        auth: authSlice,
        authEmp: authEmpSlice,
        government:govSlice,
        employees: employeeSlice,
        logs:LogsSlice,
        complaints:compsSlice,
        adminComps:adminCompsSlice

    },
});