import { useSelector, useDispatch } from "react-redux";
import { GetComp, resetstate,AddNote,AddInfo } from "../../Features/complaints/complaintsSlice";
import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { useState } from "react";
import { toast } from "react-toastify";
import {
  Box,
  Typography,
  Paper,
  Divider,
  Stack,
} from "@mui/material";
import Button from "../../components/Button/Button";

export const CompsDetails = () => {
const [openNoteModal, setOpenNoteModal] = useState(false);
const [noteText, setNoteText] = useState("");
const [isInternal, setIsInternal] = useState(false);
const [openInfoModal, setOpenInfoModal] = useState(false);
const [infoMessage, setInfoMessage] = useState("");

  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();

  const { complaint, loading,noteError,noteSuccess,noteload,addLoad,addSuccess,addError } = useSelector(
    (state) => state.complaints
  );
const handleAddNote = () => {
  if (!noteText.trim()) {
    toast.error("الرجاء إدخال نص الملاحظة");
    return;
  }

  const payload = {
    note: noteText,
    isInternal: isInternal, // true أو false
  };

  dispatch(AddNote({ id, data: payload }))
    .unwrap()
    .then(() => {
      toast.success("تمت إضافة الملاحظة بنجاح");
      setOpenNoteModal(false);
      setNoteText("");
      setIsInternal(false);
      dispatch(GetComp(id)); // تحديث التفاصيل
    })
    .catch(() => {
      toast.error("حدث خطأ أثناء إضافة الملاحظة");
    });
};
const handleAddInfo = () => {
  if (!infoMessage.trim()) {
    toast.error("الرجاء إدخال نص المعلومات");
    return;
  }

  const payload = {
    message: infoMessage,
    version: 2, 
  };
 console.log(payload)
  dispatch(AddInfo({ id, data: payload }))
    .unwrap()
    .then(() => {
      toast.success("تم إرسال المعلومات بنجاح");
      setOpenInfoModal(false);
      setInfoMessage("");
      dispatch(GetComp(id)); 
    })
    .catch(() => {
      toast.error("حدث خطأ أثناء إرسال المعلومات");
    });
};


  useEffect(() => {
    dispatch(GetComp(id));

    return () => {
      dispatch(resetstate());
    };
  }, [dispatch, id]);

  if (loading || !complaint) {
    return (
      <Typography align="center" mt={4}>
        جاري تحميل تفاصيل الشكوى...
      </Typography>
    );
  }

  const {
    referenceNumber,
    type,
    location,
    description,
    status,
    createdAt,
    user,
    attachments,
    notes,
    additionalInfoMessage,
  } = complaint;

  return (
    <Box sx={{ direction: "rtl", p: 3 }}>
      <Button
        text="رجوع"
        width="120px"
        onClick={() => navigate("/complaints")}
      />
        <Button
        text="اضافة ملاحظة"
        width="120px"
        
        onClick={() => setOpenNoteModal(true)}
      />
      <Button
  text="إضافة معلومات"
  width="140px"
  onClick={() => setOpenInfoModal(true)}
/>


      <Paper sx={{ p: 3, mt: 2 }}>
        <Typography variant="h5" gutterBottom>
          تفاصيل الشكوى
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Stack spacing={1.5}>
          <Typography><b>رقم الشكوى:</b> {referenceNumber || "—"}</Typography>
          <Typography><b>نوع الشكوى:</b> {type || "—"}</Typography>
          <Typography><b>الحالة:</b> {status || "—"}</Typography>
          <Typography><b>الموقع:</b> {location || "—"}</Typography>
          <Typography><b>الوصف:</b> {description || "—"}</Typography>
          <Typography>
            <b>تاريخ الإنشاء:</b>{" "}
            {createdAt ? new Date(createdAt).toLocaleString() : "—"}
          </Typography>
        </Stack>

        <Divider sx={{ my: 3 }} />

     
        <Typography variant="h6" gutterBottom>
          معلومات مقدم الشكوى
        </Typography>

        <Stack spacing={1}>
          <Typography><b>الاسم:</b> {user?.name || "غير معروف"}</Typography>
          <Typography><b>البريد الإلكتروني:</b> {user?.email || "—"}</Typography>
          <Typography><b>الهاتف:</b> {user?.phone || "—"}</Typography>
        </Stack>

        <Divider sx={{ my: 3 }} />

       {/* الملاحظات */}
<Typography variant="h6" gutterBottom>
  الملاحظات
</Typography>

{notes && notes.length > 0 ? (
  <Stack spacing={2}>
    {notes.map((note) => (
      <Paper
        key={note.id}
        sx={{
          p: 2,
          backgroundColor: note.isInternal ? "#fff8e1" : "#e3f2fd",
          borderRight: note.isInternal
            ? "4px solid #ff9800"
            : "4px solid #1976d2",
        }}
      >
        <Stack spacing={0.5}>
          <Typography fontWeight="bold">
            {note.isInternal ? "ملاحظة داخلية" : "ملاحظة"}
          </Typography>

          <Typography>
            {note.note || "—"}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            {note.employee
              ? `${note.employee.firstName} ${note.employee.lastName}`
              : "غير معروف"}
            {" • "}
            {note.createdAt
              ? new Date(note.createdAt).toLocaleString()
              : ""}
          </Typography>
        </Stack>
      </Paper>
    ))}
  </Stack>
) : (
  <Typography color="text.secondary">
    لا توجد ملاحظات
  </Typography>
)}

        <Divider sx={{ my: 3 }} />

        {/* المرفقات */}
        <Typography variant="h6" gutterBottom>
          المرفقات
        </Typography>

        {attachments && attachments.length > 0 ? (
          attachments.map((file, index) => (
            <Typography key={index}>📎 {file.name}</Typography>
          ))
        ) : (
          <Typography color="text.secondary">
            لا توجد مرفقات
          </Typography>
        )}

        {/* رسالة معلومات إضافية */}
        {additionalInfoMessage && (
          <>
            <Divider sx={{ my: 3 }} />
            <Typography variant="h6">معلومات إضافية مطلوبة</Typography>
            <Typography>{additionalInfoMessage}</Typography>
          </>
        )}
      </Paper>
      <Dialog
  open={openNoteModal}
  onClose={() => setOpenNoteModal(false)}
  fullWidth
  maxWidth="sm"
  dir="rtl"
   disableScrollLock  
  sx={{
    zIndex: 1200
  }}
>
  <DialogTitle>إضافة ملاحظة</DialogTitle>

  <DialogContent>
    <TextField
      label="نص الملاحظة"
      multiline
      rows={4}
      fullWidth
      margin="normal"
      value={noteText}
      onChange={(e) => setNoteText(e.target.value)}
    />

    <FormControlLabel
      control={
        <Checkbox
          checked={isInternal}
          onChange={(e) => setIsInternal(e.target.checked)}
        />
      }
      label="ملاحظة داخلية (لا تظهر للمواطن)"
    />
  </DialogContent>

  <DialogActions>
    <Button
      text="إلغاء"
      backgroundColor="#eee"
      textColor="#333"
      onClick={() => setOpenNoteModal(false)}
    />

    <Button
      text={noteload ? "جاري الإرسال..." : "حفظ"}
      onClick={handleAddNote}
    />
  </DialogActions>
</Dialog>
<Dialog
  open={openInfoModal}
  onClose={() => setOpenInfoModal(false)}
  fullWidth
  maxWidth="sm"
  dir="rtl"
   disableScrollLock   // ⭐ مهم
  sx={{
    zIndex: 1200
  }}
>
  <DialogTitle>إضافة معلومات إضافية</DialogTitle>

  <DialogContent>
    <TextField
      label="نص المعلومات"
      multiline
      rows={4}
      fullWidth
      margin="normal"
      value={infoMessage}
      onChange={(e) => setInfoMessage(e.target.value)}
    />
  </DialogContent>

  <DialogActions>
    <Button
      text="إلغاء"
      backgroundColor="#eee"
      textColor="#333"
      onClick={() => setOpenInfoModal(false)}
    />

    <Button
      text={addLoad ? "جاري الإرسال..." : "إرسال"}
      onClick={handleAddInfo}
    />
  </DialogActions>
</Dialog>


    </Box>
  );
};
