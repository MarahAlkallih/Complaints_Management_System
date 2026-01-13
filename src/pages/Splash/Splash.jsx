import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { checkAuth } from "../../store/features/auth/authSlice";
import "./Splash.css";

const Splash = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const checkToken = async () => {
      const token = localStorage.getItem("token");
      
      if (token) {
     
        try {
          await dispatch(checkAuth()).unwrap();
        } catch (error) {
      
          console.error("Auth check failed:", error);
        }
      }
      
      setChecked(true);
    };

    checkToken();
  }, [dispatch]);

  useEffect(() => {
    if (checked) {
      const timer = setTimeout(() => {
        if (isAuthenticated) {
          navigate("/home", { replace: true });
        } else {
          navigate("/login", { replace: true });
        }
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [checked, isAuthenticated, navigate]);

  return (
    <div className="splash-container">
      <div className="splash-content">
        <div className="splash-logo">
          <h1>نظام إدارة الشكاوى</h1>
        </div>
        <div className="splash-loader">
          <div className="spinner"></div>
        </div>
        <p className="splash-text">جاري التحميل...</p>
      </div>
    </div>
  );
};

export default Splash;

