import "./Employees.css";
import { useMemo, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { DataGrid } from "@mui/x-data-grid";
import AddEmployeeModal from "../../components/Employee/AddEmployeeModal";
import { GetAllEmp, resetState } from "../../Features/employee/employeeSlice";
import { useDispatch, useSelector } from "react-redux";
import { Edit, Visibility } from "@mui/icons-material";
import EditEmployeeModal from "../../components/Employee/EditEmp";
const Employees = () => {
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const navigate = useNavigate();
  const { employees, loading } = useSelector((state) => state.employees);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(GetAllEmp());
  }, [dispatch]);


  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });

 const rows = useMemo(() => {
  return Array.isArray(employees)
    ? employees
        .filter((e) => e)
        .map((e, index) => ({
          id: e.id ?? index + 1, // 👈 حل مضمون
          fullName: `${e.firstName} ${e.lastName}`,
          email: e.email,
          status: e.isActive ? "نشط" : "غير نشط",
        }))
    : [];
}, [employees]);



  const columns = useMemo(
    () => [
      {
        field: "fullName",
        headerName: "اسم الموظف",
        flex: 1,
        headerAlign: "left",
        align: "right",
      },
      {
        field: "email",
        headerName: "البريد الإلكتروني",
        flex: 1,
        headerAlign: "left",
        align: "right",
      },
      {
        field: "status",
        headerName: "الحالة",
        flex: 0.5,
        headerAlign: "left",
        align: "right",
      },

      {
        field: "actions",
        headerName: "الإجراءات",
        flex: 0.6,
        sortable: false,
        filterable: false,
        renderCell: (params) => (
          <div style={{ display: "flex", gap: "10px" }}>
            <Edit
              style={{ cursor: "pointer", color: "#2A774A", padding: "10px" }}
              onClick={() => {
                setSelectedId(params.row.id);
                setEditOpen(true);
              }}
            />

            <Visibility
              style={{ cursor: "pointer", color: "#555", padding: "10px" }}
              onClick={() => navigate(`/employees/${params.row.id}`)}
            />
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="employees-page" dir="rtl">
      <div className="emp-head-container">
        <h2>الموظفين</h2>
        <button className="emp-add-btn" onClick={() => setOpen(true)}>
          اضافة موظف
        </button>
      </div>

      <div className="emp-grid-wrapper">
        <DataGrid
          className="emp-datagrid"
          rows={rows}
          columns={columns}
          loading={loading}   // ⭐ عرض لودينغ
          localeText={{
            noRowsLabel: "لا يوجد بيانات",
            toolbarExport: "تصدير",
          }}
          slotProps={{
            pagination: { labelRowsPerPage: "عدد الصفوف في الصفحة" },
          }}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          pageSizeOptions={[5, 10, 25]}
          disableRowSelectionOnClick
          sx={{
            direction: "rtl",
            "& .MuiDataGrid-columnHeader": {
              justifyContent: "flex-end",
            },
            "& .MuiDataGrid-cell": {
              justifyContent: "flex-end",
            },
          }}
        />
      </div>

      <AddEmployeeModal open={open} onClose={() => setOpen(false)} />
      <EditEmployeeModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        id={selectedId}
      />

    </div>
  );
};

export default Employees;
