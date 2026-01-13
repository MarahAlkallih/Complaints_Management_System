import { Grid, Box, Typography } from "@mui/material";
import GovCard from "../../components/Card/Card";
import ConfirmDialog from "../../components/Global/ConfirmModal";
import { useState, useEffect } from "react";
import { AddGovModal } from "../../components/GovModals/AddGovModal";
import Button from "../../components/Button/Button";
import { DisplayGovModal } from "../../components/GovModals/DisplayGovModal";
import { useSelector, useDispatch } from "react-redux";
import { GetAllGov, GetGov, EditGov, DeleteGov, resetState } from "../../Features/government/governmentSlice";
import "./Government.css";

function Government() {
  const dispatch = useDispatch();
  const {
    loading,
    getError,
    getSuccess,
    editError,
    editSuccess,
    deleteError,
    deleteSuccess,
    governments,
    government
  } = useSelector((state) => state.government);

  const [openConfirm, setOpenConfirm] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [openView, setOpenView] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    dispatch(GetAllGov());
    console.log(governments);
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(GetAllGov());
  };

  const handleDeleteClick = (item) => {
    setSelectedItem(item);
    setOpenConfirm(true);
  };

  const handleConfirmDelete = () => {
    setSelectedItem(null);
    setOpenConfirm(false);
  };


  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "'Cairo', sans-serif" }}>
        <h3>جاري التحميل...</h3>
      </div>
    );
  }

  return (
    <div>
      <div className="gov-page" dir="rtl">
        <div className="gov-head">
          <h2>الوزارات</h2>
          <Button
            text="إضافة وزارة"
            backgroundColor="#2A774A"
            textColor="#fff"
            width="140px"
            height="45px"
            onClick={() => setOpenAdd(true)}
          />
        </div>
      </div>

      <Box dir="rtl" sx={{ p: 3 }}>

        {getError ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "400px",
              textAlign: "center",
              gap: 2,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: "#d32f2f",
                fontSize: "18px",
                fontWeight: 500,
                mb: 1,
              }}
            >
              {getError.title || "حدث خطأ"}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#666",
                fontSize: "14px",
                mb: 2,
              }}
            >
              {getError.message || "حدث خطأ غير متوقع"}
            </Typography>
            <Button
              text="إعادة المحاولة"
              backgroundColor="#2A774A"
              textColor="#fff"
              width="150px"
              height="45px"
              onClick={handleRetry}
            />
          </Box>
        ) : (
          // عرض الـ list عند عدم وجود أخطاء
          <Grid container spacing={3} mt={2}>
            {governments && governments.length > 0 ? (
              governments.map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.id}>
                <GovCard
  item={item}
  onView={() => {
    setSelectedId(item.id);
    setOpenView(true);
  }}
  onEdit={(i) => console.log("تعديل", i)}
  onDelete={(i) => {
    setSelectedItem(i);
    setOpenConfirm(true);
  }}
/>

                </Grid>
              ))
            ) : (
              !loading && (
                <Grid item xs={12}>
                  <Box
                    sx={{
                      textAlign: "center",
                      py: 4,
                      color: "#666",
                    }}
                  >
                    <Typography variant="body1">
                      لا توجد وزارات متاحة
                    </Typography>
                  </Box>
                </Grid>
              )
            )}
          </Grid>
        )}

        <ConfirmDialog
          open={openConfirm}
          onClose={() => setOpenConfirm(false)}
          onConfirm={() => console.log("حذف:", selectedItem)}
          text={selectedItem?.title}
        />

        <AddGovModal open={openAdd} onClose={() => setOpenAdd(false)} />
          <DisplayGovModal 
  open={openView} 
  onClose={() => setOpenView(false)} 
  id={selectedId}
/>

      </Box>
    </div>
  );
}

export default Government;
