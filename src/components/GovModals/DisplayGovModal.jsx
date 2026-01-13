import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import Button from "../Button/Button";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { GetGov, resetState } from "../../Features/government/governmentSlice";

export const DisplayGovModal = ({ open, onClose, id }) => {
  const dispatch = useDispatch();
  
  const { loading, government } = useSelector((state) => state.government);

useEffect(() => {
  if (open && id) {
    dispatch(GetGov(id));
  }
}, [open, id, dispatch]);

useEffect(() => {
  console.log("Government changed:", government);
}, [government]);


  const handleClose = () => {
    console.log(government);
    dispatch(resetState());
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} dir="rtl"
      PaperProps={{ sx: { width: "450px", maxWidth: "400px" } }}>
      
      <DialogTitle fontFamily={"Cairo"}>التفاصيل</DialogTitle>

      <DialogContent>
        {loading ? (
          <p>جاري تحميل التفاصيل...</p>
        ) : (
          <>
            <p>الاسم: {government?.name}</p>
            <p>الإيميل: {government?.contactEmail}</p>
            <p>الوصف: {government?.description}</p>
            <p>المحافظة: {government?.governorate}</p>
          </>
        )}
      </DialogContent>

      <DialogActions>
        <Button
          text="اغلاق"
          backgroundColor="#f8f8f8"
          textColor="#666"
          width="80px"
          height="40px"
          onClick={handleClose}
        />
      </DialogActions>
    </Dialog>
  );
};
