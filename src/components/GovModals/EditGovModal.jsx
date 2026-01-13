import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import Button from "../Button/Button";
import { useState, useEffect, useCallback } from "react";
import InputField from "../Fields/InputField";
import { useSelector, useDispatch } from "react-redux";
import { GetGov, EditGov, GetAllGov, resetState } from "../../Features/government/governmentSlice";
import { toast } from "react-toastify";

export const EditGovModal = ({ open, onClose, id }) => {
  const dispatch = useDispatch();

  const { loading, government, editSuccess, editError } = useSelector(
    (state) => state.government
  );

  const [info, setInfo] = useState({
    name: "",
    contactEmail: "",
    description: "",
    governorate: "",
  });
  const [originalInfo, setOriginalInfo] = useState({
    name: "",
    contactEmail: "",
    description: "",
    governorate: "",
  });


  useEffect(() => {
    if (open && id) {
      dispatch(GetGov(id));
    }
  }, [open, id, dispatch]);

 
  useEffect(() => {
    if (government) {
      const data = {
        name: government.name || "",
        contactEmail: government.contactEmail || "",
        description: government.description || "",
        governorate: government.governorate || "",
      };
      setInfo(data);
      setOriginalInfo(data);
    }
  }, [government]);

  // Memoization: handleChange لا يُعاد إنشاؤه إلا إذا تغير info
  const handleChange = useCallback((key, value) => {
    setInfo((prev) => ({ ...prev, [key]: value }));
  }, []);

  // Memoization: handleSave لا يُعاد إنشاؤه إلا إذا تغير id أو originalInfo
  const handleSave = useCallback(() => {
    if (!id) return;

    const changedFields = {};
    Object.keys(info).forEach((key) => {
      if (info[key] !== originalInfo[key]) {
        changedFields[key] = info[key];
      }
    });

    if (Object.keys(changedFields).length === 0) {
      toast.info("لم يتم تعديل أي بيانات");
      return;
    }

    dispatch(EditGov({ id, data: changedFields }));
  }, [id, info, originalInfo, dispatch]);

  useEffect(() => {
    if (editSuccess) {
      toast.success("تم تعديل الوزارة بنجاح");
      dispatch(GetAllGov());
      dispatch(resetState());
      onClose();
    }

    if (editError) {
      toast.error(editError?.message || "حدث خطأ أثناء التعديل");
      dispatch(resetState());
    }
  }, [editSuccess, editError, dispatch, onClose]);

  // Memoization: handleClose لا يُعاد إنشاؤه إلا إذا تغير onClose
  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      dir="rtl"
      PaperProps={{
        sx: { width: "450px", maxWidth: "400px" },
      }}
    >
      <DialogTitle fontFamily={"Cairo"}>تعديل الوزارة</DialogTitle>

      <DialogContent>
        <InputField
          label={"اسم الوزارة"}
          value={info.name}
          onChange={(e) => handleChange("name", e.target.value)}
          borderColor="#72a98f"
          width="100%"
        />

        <InputField
          label={"الايميل"}
          value={info.contactEmail}
          onChange={(e) => handleChange("contactEmail", e.target.value)}
          borderColor="#72a98f"
          width="100%"
        />

        <InputField
          label={"الوصف"}
          value={info.description}
          onChange={(e) => handleChange("description", e.target.value)}
          borderColor="#72a98f"
          width="100%"
        />

        <InputField
          label={"العنوان"}
          value={info.governorate}
          onChange={(e) => handleChange("governorate", e.target.value)}
          borderColor="#72a98f"
          width="100%"
        />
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

        <Button
          text={loading ? "جاري..." : "حفظ"}
          backgroundColor="#2A774A"
          textColor="#fff"
          width="80px"
          height="40px"
          disabled={loading}
          onClick={handleSave}
        />
      </DialogActions>
    </Dialog>
  );
};










