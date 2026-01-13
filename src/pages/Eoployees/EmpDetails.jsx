import { useSelector, useDispatch } from "react-redux";
import { GetEmp, resetState ,ActiveEmp,InActiveEmp } from "../../Features/employee/employeeSlice";
import { useEffect } from "react";
import Button from "../../components/Button/Button";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Paper } from "@mui/material";
import { toast } from "react-toastify";

export const EmpDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { loading, getError, employee ,loadActive,loadinActive,activeted,inactiveted } = useSelector((state) => state.employees);
async function handelMakeActiv() {
  try {
    const result = await dispatch(ActiveEmp(id)).unwrap();
    toast.success(result.message);
  } catch (err) {
    console.log(err?.message)
    toast.error(err?.message || "حدث خطأ أثناء التفعيل");
  } finally {
    dispatch(resetState());
  }
}

async function handleInActivited() {
  try {
    const result = await dispatch(InActiveEmp(id)).unwrap();
   toast.success(result.message)
  } catch (err) {
    toast.error(err?.message || "حدث خطأ أثناء التعطيل");
  } finally {
    dispatch(resetState());
  }
}

  useEffect(() => {
    dispatch(GetEmp(id));
    if(activeted){
       
         dispatch(resetState())
       }
       if(inactiveted){
          dispatch(resetState())
       }
  }, [dispatch, id]);

  return (
    <Box sx={{ p: 3, direction: "rtl" }}>
      <Button
        text="رجوع"
        backgroundColor="#f8f8f8"
        textColor="#333"
        width="150px"
        height="40px"
        onClick={() => navigate("/employees")}
      />

      {/* تحميل */}
      {loading && <Typography sx={{ mt: 2 }}>جاري تحميل البيانات...</Typography>}

      {/* خطأ */}
      {getError && (
        <Typography sx={{ mt: 2, color: "red" }}>
          حدث خطأ أثناء جلب البيانات.
        </Typography>
      )}

      {/* بيانات الموظف */}
      {employee && (
        <><Paper sx={{ mt: 3, p: 3, background: "#fff" }} elevation={3}>
          <Typography variant="h5" sx={{ mb: 2, fontFamily: "Cairo" }}>
            تفاصيل الموظف
          </Typography>

          <Typography><strong>الاسم الأول:</strong> {employee.firstName}</Typography>
          <Typography><strong>اسم الأب:</strong> {employee.fatherName}</Typography>
          <Typography><strong>الاسم الأخير:</strong> {employee.lastName}</Typography>
          <Typography><strong>البريد الإلكتروني:</strong> {employee.email}</Typography>
          <Typography>
            <strong>الحالة:</strong> {employee.isActive ? "نشط" : "غير نشط"}
          </Typography>

          <Typography sx={{ mt: 2, fontWeight: "bold" }}>
            بيانات الوزارة:
          </Typography>

          <Typography>
            <strong>اسم الوزارة:</strong> {employee.Government?.name}
          </Typography>
          <Typography>
            <strong>المحافظة:</strong> {employee.Government?.governorate}
          </Typography>
        </Paper>
           <Button 
            text={loadActive? "جاري التفعيل" : "تنشيط الموظف"}
            backgroundColor="green"
            textColor="#fff"
            width="150px"
            onClick={handelMakeActiv}
            />
                <Button 
            text={loadinActive? "جاري الغاء التفعيل" : "تعطيل الموظف"}
            backgroundColor="red"
            textColor="#fff"
            width="150px"
            onClick={handleInActivited}
            />
        </>
        
        
      )}
    </Box>
  );
};
