import "./Sidebar.css";
import { Data } from "./SidebarData";
import { Link } from "react-router-dom";
import { useMemo } from "react";

export default function Sidebar({ isOpen, onClose }) {

  // اجلب الدور من localStorage
  const role = localStorage.getItem("role");

  // Memoization: فلترة اللينكات حسب الدور - لا تُعاد إلا إذا تغير role
  const allowedLinks = useMemo(() => {
    return Data.filter(item => item.roles.includes(role));
  }, [role]);

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>

      {allowedLinks.map((element, index) => (
        <ul key={index}>
          <li className="sidebar-element">
            <Link to={element.link} className="sidebar-link">
              {element.name}
            </Link>
          </li>
        </ul>
      ))}

      {/* زر الإغلاق في الموبايل */}
      <button className="close-btn" onClick={onClose}>×</button>
    </div>
  );
}
