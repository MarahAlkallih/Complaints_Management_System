import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useState, useEffect } from "react";
import InputFieled from "../Fields/InputField";
import Button from "../Button/Button";
import { GetAllGov } from "../../Features/government/governmentSlice";
import { useDispatch, useSelector } from "react-redux";
import SelectedField from "../Fields/SelectField";
import { AddEmp, resetState } from "../../Features/employee/employeeSlice";
import { toast } from "react-toastify";

export default function AddEmployeeModal({ open, onClose }) {
  const dispatch = useDispatch();
  const { governments } = useSelector((state) => state.government);
  const { loading, addSuccess, addError } = useSelector((state) => state.employees);

  const [emp, setEmp] = useState({
    firstName: "",
    fatherName: "",
    lastName: "",
    email: "",
    password: "",
    governmentId: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (key, value) => {
    setEmp({ ...emp, [key]: value });
    setErrors({ ...errors, [key]: "" }); 
  };

  useEffect(() => {
    dispatch(GetAllGov());
  }, [dispatch]);

  useEffect(() => {
    if (addSuccess) {
      toast.success("تم إضافة الموظف بنجاح");
      onClose();
      setEmp({   
    firstName: "",
    fatherName: "",
    lastName: "",
    email: "",
    password: "",
    governmentId: "",});
      dispatch(resetState());
    }

    if (addError) {
      toast.error(addError);
      dispatch(resetState());
    }
  }, [addSuccess, addError, dispatch]);

  // -------------------- التحقق --------------------
  const validate = () => {
  let newErrors = {};

  if (!emp.firstName.trim()) newErrors.firstName = "هذا الحقل مطلوب";
  if (!emp.fatherName.trim()) newErrors.fatherName = "هذا الحقل مطلوب";
  if (!emp.lastName.trim()) newErrors.lastName = "هذا الحقل مطلوب";

  if (!emp.email.trim()) {
    newErrors.email = "هذا الحقل مطلوب";
  } 
  // else if (!emp.email.endsWith("@gov.ly")) {
  //   newErrors.email = "يجب أن ينتهي البريد بـ @gov.ly";
  // }

  if (!emp.password.trim()) {
    newErrors.password = "هذا الحقل مطلوب";
  } else if (emp.password.length < 8) {
    newErrors.password = "كلمة المرور يجب أن تكون 8 محارف على الأقل";
  }

  if (!emp.governmentId) newErrors.governmentId = "الرجاء اختيار وزارة";

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

  const handleSave = () => {
    if (!validate()) return;
    console.log(emp)
    dispatch(AddEmp(emp));
  };

  const govOptions =
    governments?.map((g) => ({
      value: g.id,
      label: g.name,
    })) || [];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      sx={{
        "& .MuiDialog-paper": {
          width: "400px",
          maxWidth: "400px",
          direction: "rtl",
        },
      }}
    >
      <DialogTitle fontFamily={"Cairo"}>إضافة موظف جديد</DialogTitle>

      <DialogContent>
      <InputFieled
  label="الاسم الأول"
  value={emp.firstName}
  onChange={(e) => handleChange("firstName", e.target.value)}
  error={errors.firstName}
/>

<InputFieled
  label="اسم الأب"
  value={emp.fatherName}
  onChange={(e) => handleChange("fatherName", e.target.value)}
  error={errors.fatherName}
/>

<InputFieled
  label="الاسم الأخير"
  value={emp.lastName}
  onChange={(e) => handleChange("lastName", e.target.value)}
  error={errors.lastName}
/>

<InputFieled
  label="الإيميل"
  value={emp.email}
  onChange={(e) => handleChange("email", e.target.value)}
  error={errors.email}
/>

<InputFieled
  label="كلمة المرور"
  type="password"
  value={emp.password}
  onChange={(e) => handleChange("password", e.target.value)}
  error={errors.password}
/>

<SelectedField
  label="الوزارة"
  name="governmentId"
  value={emp.governmentId}
  onChange={(e) => handleChange("governmentId", e.target.value)}
  options={govOptions}
  error={errors.governmentId}
/>

      </DialogContent>

      <DialogActions>
        <Button
          text="اغلاق"
          backgroundColor="#f8f8f8"
          textColor="#666"
          onClick={onClose}
        />

        <Button
          text={loading ? "جاري الاضافة" : "حفظ"}
          backgroundColor="#2A774A"
          textColor="#fff"
          onClick={handleSave}
        />
      </DialogActions>
    </Dialog>
  );
}
