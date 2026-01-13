import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { GetGov , GetEmpGov , ActiveGov ,resetState ,InActiveGov} from "../../Features/government/governmentSlice";
import Button from "../../components/Button/Button";
import { Box, Typography, Paper } from "@mui/material";
import { toast } from "react-toastify";

const GovernmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, government ,emps ,loadActive,activeMessage,activeted ,loadinActive ,inactiveted} = useSelector((state) => state.government);
 async function handelMakeActiv() {
  try {
    const result = await dispatch(ActiveGov(id)).unwrap();
    toast.success(result.message);
  } catch (err) {
    toast.error(err?.message || "حدث خطأ أثناء التفعيل");
  } finally {
    dispatch(resetState());
  }
}

async function handleInActivited() {
  try {
    const result = await dispatch(InActiveGov(id)).unwrap();
    toast.success(result.message);
  } catch (err) {
    toast.error(err?.message || "حدث خطأ أثناء التعطيل");
  } finally {
    dispatch(resetState());
  }
}

  useEffect(() => {
    if (id) {
      dispatch(GetGov(id));
      dispatch(GetEmpGov(id));
    
    }
    if(activeted){
    
      dispatch(resetState())
    }
    if(inactiveted){
       dispatch(resetState())
    }
  }, [id, dispatch]);

  console.log(activeted)
  return (
    <Box dir="rtl" sx={{ p: 3 }}>
      <Button
        text="رجوع للوزارات"
        backgroundColor="#f8f8f8"
        textColor="#333"
        width="150px"
        height="40px"
        onClick={() => navigate("/government")}
      />

      <Paper sx={{ mt: 3, p: 3 }}>
        {loading || !government ? (
          <Typography>جاري تحميل التفاصيل...</Typography>
        ) : (
          <>
            <Typography variant="h5" sx={{ mb: 2 }}>
              تفاصيل الوزارة
            </Typography>
            <Typography sx={{ mb: 1 }}>الاسم: {government.name}</Typography>
            <Typography sx={{ mb: 1 }}>
              الإيميل: {government.contactEmail}
            </Typography>
            <Typography sx={{ mb: 1 }}>
              الوصف: {government.description}
            </Typography>
            <Typography sx={{ mb: 1 }}>
              المحافظة: {government.governorate}
            </Typography>
              {/* <Typography sx={{ mb: 1 }}>
             {activeted? "الوزارة نشطة" : "الوزارة غير نشطة"}
            </Typography> */}
            <Button 
            text={loadActive? "جاري التفعيل" : "تنشيط الوزارة"}
            backgroundColor="green"
            textColor="#fff"
            width="150px"
            onClick={handelMakeActiv}
            />
                <Button 
            text={loadinActive? "جاري الغاء التفعيل" : "تعطيل الوزارة"}
            backgroundColor="red"
            textColor="#fff"
            width="150px"
            onClick={handleInActivited}
            />
          </>
        )}
      </Paper>
   <div>
  {emps && emps.length > 0 ? (
    emps.map((emp) => (
      <ul key={emp.id}>
        {emp.firstName} {emp.lastName}
      </ul>
    ))
  ) : (
    <p>لا يوجد موظفين</p>
  )}
</div>
    </Box>
  );
};

export default GovernmentDetails;










