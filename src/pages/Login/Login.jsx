import "./Login.css";
import start from "../../assets/start.svg";
import { useState, useEffect } from "react";
import InputField from "../../components/Fields/InputField";
import Button from "../../components/Button/Button";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { login, resetStatus } from "../../Features/auth/authSlice";
import {
  loginEmp,
  resetStatus as resetEmpStatus,
} from "../../Features/auth/auth_emp/authEmpSlice";
import SelectField from "../../components/Fields/SelectField";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(""); // 🔹 الدور
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    role: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const adminAuth = useSelector((state) => state.auth);
  const employeeAuth = useSelector((state) => state.authEmp);

  const activeAuthState = role === "employee" ? employeeAuth : adminAuth;
  const loading = activeAuthState?.loading ?? false;

  // ======================= VALIDATION ==========================
  function validateFields() {
    let hasError = false;
    const newErrors = { email: "", password: "", role: "" };

    if (!email.trim()) {
      newErrors.email = "الحقل مطلوب";
      hasError = true;
    } 
    // else if (!email.includes("@gmail.com")) {
    //   newErrors.email = "يجب أن يحتوي على @gmail.com";
    //   hasError = true;
    // }

    if (!password.trim()) {
      newErrors.password = "الحقل مطلوب";
      hasError = true;
    } else if (password.length < 7) {
      newErrors.password = "كلمة السر يجب أن تكون 7 أحرف على الأقل";
      hasError = true;
    }

    if (!role) {
      newErrors.role = "يجب اختيار الدور";
      hasError = true;
    }

    setErrors(newErrors);
    return !hasError;
  }

  // ========================== SUBMIT ==========================
  const handleSubmit = async () => {
    if (!validateFields()) {
      toast.error("يرجى تصحيح الأخطاء في النموذج!");
      return;
    }

    const thunk = role === "employee" ? loginEmp : login;

    try {
      await dispatch(thunk({ email, password })).unwrap();
      toast.success("تم تسجيل الدخول بنجاح!");
      navigate("/");
    } catch (err) {
 toast.error(err?.message || err || "حدث خطأ");

    }
  };

  // ========================== EFFECTS ==========================
  useEffect(() => {
    if (!adminAuth) return;
    if (adminAuth.error || adminAuth.success) {
      dispatch(resetStatus());
    }
  }, [adminAuth?.error, adminAuth?.success, dispatch]);

  useEffect(() => {
    if (!employeeAuth) return;
    if (employeeAuth.error || employeeAuth.success) {
      dispatch(resetEmpStatus());
    }
  }, [employeeAuth?.error, employeeAuth?.success, dispatch]);

  // ========================== JSX ==========================
  return (
    <div className="login-container">
      <div className="login-form-section">
        <h2 className="title">نظام إدارة الشكاوى الحكومية</h2>

        <InputField
          label="ايميل"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          width="350px"
          height="50px"
          borderColor="#34d399"
          error={errors.email}
        />

        <InputField
          label="كلمة السر"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          width="350px"
          height="50px"
          borderColor="#34d399"
          error={errors.password}
        />

        <SelectField
          label="الدور"
          name="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          options={[
            { value: "admin", label: "أدمن" },
            { value: "employee", label: "موظف" },
          ]}
          error={errors.role}
        />

        <Button
          text={loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
          backgroundColor="#1f7a3f"
          textColor="#fff"
          border="2px solid #166534"
          width="200px"
          height="50px"
          type="submit"
          onClick={handleSubmit}
        />
      </div>

      <div className="login-illustration-section">
        <img className="login-svg" src={start} alt="illustration" />
      </div>
    </div>
  );
}
