import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetComps, EditComp } from "../../Features/complaints/complaintsSlice";
import { GetAdminComps } from "../../Features/auth/admin_comps/adminSompsSlice";
import { Card, CardContent, Typography, Button, Box, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { TextField } from "@mui/material";

export const Complaints = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [openStatusModal, setOpenStatusModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedCompId, setSelectedCompId] = useState(null);
  const [version, setVersion] = useState(1);

  // حالة الصفحة والـ limit
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { loading, complaints, loadEdit } = useSelector(
    (state) => state.complaints
  );
  const adminCompsState = useSelector((state) => state.adminComps);

  const role = localStorage.getItem("role");
  const isAdmin = role === "admin";

  // اختر الليست وحالة التحميل حسب الدور
  const complaintsList = isAdmin ? adminCompsState.comps : complaints;
  const listLoading = isAdmin ? adminCompsState.compLoad : loading;

  const handleOpenStatusModal = (comp) => {
    setSelectedCompId(comp.id);
    setSelectedStatus(comp.status); 
    setOpenStatusModal(true);
  };

  const handleSaveStatus = () => {
    if (!selectedStatus || !version) return;

    // تعديل الحالة متاح فقط للموظف، ليس للأدمن
    if (isAdmin) return;

    dispatch(
      EditComp({
        id: selectedCompId,
        data: {
          status: selectedStatus,
          version: Number(version), 
        },
      })
    )
      .unwrap()
      .then(() => {
        setOpenStatusModal(false);
        // إعادة الجلب بنفس الصفحة والـ limit الحالية
        dispatch(GetComps({ page, limit }));
      });
  };

  useEffect(() => {
    if (isAdmin) {
      dispatch(GetAdminComps({ page, limit }));
    } else {
      dispatch(GetComps({ page, limit }));
    }
  }, [dispatch, page, limit, isAdmin]);

  return (
    <div style={{ direction: "rtl", padding: "20px" }}>
      <h2 style={{ textAlign: "right", fontFamily:"Cairo" }}>قائمة الشكاوى</h2>

      {listLoading && (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 2,
          mt: 3,
        }}
      >
        {Array.isArray(complaintsList) && complaintsList.length > 0 ? (
          complaintsList.map((comp) => (
          <Card key={comp.id} sx={{ p: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                رقم الشكوى: {comp.referenceNumber}
              </Typography>

              <Typography sx={{ mt: 1 }}>
                <strong>النوع:</strong> {comp.type}
              </Typography>

              <Typography sx={{ mt: 1 }}>
                <strong>الحالة:</strong>{" "}
                <span
                  style={{
                    color:
                      comp.status === "NEW"
                        ? "blue"
                        : comp.status === "IN_PROGRESS"
                        ? "orange"
                        : "green",
                    fontWeight: "bold",
                  }}
                >
                  {comp.status}
                </span>
              </Typography>

              <Typography sx={{ mt: 1 }}>
                <strong>مقدم الشكوى:</strong> {comp?.user?.name ?? "—"}
              </Typography>

              <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => navigate(`/complaints/${comp.id}`)}
                >
                  عرض التفاصيل
                </Button>

                {!isAdmin && (
                  <Button
                    variant="outlined"
                    color="warning"
                    fullWidth
                    onClick={() => handleOpenStatusModal(comp)}
                  >
                    تعديل الحالة
                  </Button>
                )}
              </Box>

            </CardContent>
          </Card>
          ))
        ) : (
          !listLoading && (
            <Typography
              sx={{ gridColumn: "1 / -1", textAlign: "center", mt: 4 }}
            >
              لا توجد شكاوى متاحة حالياً
            </Typography>
          )
        )}

        <Dialog
          open={openStatusModal}
          onClose={() => setOpenStatusModal(false)}
          fullWidth
          maxWidth="xs"
          dir="rtl"
        >
          <DialogTitle>تعديل حالة الشكوى</DialogTitle>

          <DialogContent>
            <FormControl>
              <RadioGroup
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <FormControlLabel
                  value="NEW"
                  control={<Radio />}
                  label="جديدة"
                />
                <FormControlLabel
                  value="IN_PROGRESS"
                  control={<Radio />}
                  label="قيد المعالجة"
                />
                <FormControlLabel
                  value="REJECTED"
                  control={<Radio />}
                  label="مرفوضة"
                />
              </RadioGroup>
              <DialogContent>
                <TextField
                  label="رقم النسخة (Version)"
                  type="number"
                  fullWidth
                  margin="normal"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  inputProps={{ min: 1 }}
                />
              </DialogContent>

            </FormControl>
          </DialogContent>

          <DialogActions>
            <Button
              onClick={() => setOpenStatusModal(false)}
              variant="outlined"
            >
              إلغاء
            </Button>

            <Button
              variant="contained"
              onClick={handleSaveStatus}
              disabled={loadEdit}
            >
              {loadEdit ? "جاري الحفظ..." : "حفظ"}
            </Button>
          </DialogActions>
        </Dialog>

      </Box>
    </div>
  );
};
