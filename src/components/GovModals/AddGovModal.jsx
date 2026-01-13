import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import Button from "../Button/Button";
import { useState, useEffect } from "react";
import InputField from "../Fields/InputField";
import { useSelector, useDispatch } from "react-redux";
import { AddGov, resetState } from "../../Features/government/governmentSlice";
import { toast } from "react-toastify";

export const AddGovModal = ({ open, onClose }) => {
  const dispatch = useDispatch();

  const { loading, addSuccess, addError } = useSelector(
    (state) => state.government
  );

  const [info, setInfo] = useState({
    name: "",
    contactEmail: "",
    description: "",
    governorate: "",
  });

  const handleChange = (key, value) => {
    setInfo({ ...info, [key]: value });
  };
 useEffect(() => {
    if (addSuccess) {
      toast.success("تمت إضافة الوزارة بنجاح");
      setInfo({
        name: "",
        contactEmail: "",
        description: "",
        governorate: "",
      });
      dispatch(resetState());
      onClose();
    }

    if (addError) {
      toast.error(addError.message);
      dispatch(resetState());
    }
  }, [addSuccess, addError]);

  const handleSave = () => {
    dispatch(AddGov(info));
   console.log(info);
  };


 
  return (
    <Dialog 
  open={open} 
  onClose={onClose}
  dir="rtl"
  PaperProps={{
    sx: { width: "450px", maxWidth: "400px" }
  }}
>

      <DialogTitle fontFamily={"Cairo"}>إضافة وزارة</DialogTitle>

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
          onClick={onClose}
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
