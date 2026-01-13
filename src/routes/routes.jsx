
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}




// import { Routes, Route, Navigate } from "react-router-dom";
// import Splash from "../pages/Splash/Splash";
// import Login from "../pages/Login/Login";
// import Home from "../pages/Home/Home";
// import { useAppSelector } from "../store/hooks";


// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated } = useAppSelector((state) => state.auth);
//   return isAuthenticated ? children : <Navigate to="/login" replace />;
// };


// const PublicRoute = ({ children }) => {
//   const { isAuthenticated } = useAppSelector((state) => state.auth);
//   return !isAuthenticated ? children : <Navigate to="/home" replace />;
// };

// const AppRoutes = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Splash />} />
//       <Route
//         path="/login"
//         element={
//           <PublicRoute>
//             <Login />
//           </PublicRoute>
//         }
//       />
//       <Route
//         path="/home"
//         element={
//           <ProtectedRoute>
//             <Home />
//           </ProtectedRoute>
//         }
//       />
//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   );
// };

// export default AppRoutes;


