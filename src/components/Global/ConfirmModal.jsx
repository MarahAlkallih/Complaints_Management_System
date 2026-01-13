import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
} from "@mui/material";
import Button from "../Button/Button";

export default function ConfirmDialog({ open, onClose, onConfirm, text }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs" dir="rtl">
      <DialogTitle fontFamily={"Cairo"}>حذف {text}</DialogTitle>

      <DialogContent>
        <Typography fontFamily={"Cairo"} fontSize="16px">
         هل أنت متأكد من عملية الحذف؟
        </Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "space-between", px: 2, pb: 2, gap: 1 }}>
        <Button
          text="اغلاق"
          backgroundColor="#f8f8f8ff"
          textColor="#666666ff"
          border="#f50000ff"
          width="80px"
          height="40px"
          onClick={onClose}
        />
        <Button
          text="تأكيد"
          backgroundColor="#a1140aff"
          textColor="#fff"
          border="#3aa566ff"
          width="80px"
          height="40px"
          onClick={onConfirm}
        />
      </DialogActions>
    </Dialog>
  );
}
