import { useState } from "react";
import "./Navbar.css";
import  Button from "../Button/Button"
import { useDispatch } from "react-redux";
import { logout } from "../../Features/auth/authSlice";
import { useNavigate } from "react-router-dom";
export default function Navbar({ onToggleSidebar }) {
  const dispatch=useDispatch();
  const navigate = useNavigate();
  function handleLogout(){
    dispatch(logout());
    navigate("/login")

  }
  return (
    <nav className="navbar">
   
      <button className="menu-btn" onClick={onToggleSidebar}>
        ☰
      </button>

      <h1 className="navbar-title">لوحة التحكم</h1>

      <div className="navbar-right">
        <Button
        text="تسجيل الخروج"
        // backgroundColor="transperant"
        textColor="#fff"
        border="none"
        width="150px"
        height="40px"
        onClick={handleLogout}
        />
        {/* <span className="user-name">مرح</span> */}
      </div>
    </nav>
  );
}
