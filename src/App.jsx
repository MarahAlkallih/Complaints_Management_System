import { BrowserRouter,Route,Routes } from "react-router-dom";
import ProtectedRoute from "./routes/routes";
import PrivateLayout from "./layouts/PrivateLayout";
import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home"
import "./App.css";
import Toaster from "./components/Toaster/Toaster"
import Employees from "./pages/Eoployees/Employees";
import Government from "./pages/Government/Government";
import GovernmentDetails from "./pages/Government/GovernmentDetails";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import { EmpDetails } from "./pages/Eoployees/EmpDetails";
import { LogsListPage } from "./pages/Logs/Logs";
import {Complaints} from "./pages/Complaints/Complaints"
import { CompsDetails } from "./pages/Complaints/CompDetails";

const theme = createTheme({
  typography: {
    fontFamily: "Cairo, sans-serif",
  },
});

function App() {
  return (
  
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Toaster/>

        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<PrivateLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/government" element={<Government />} />
              <Route path="/government/:id" element={<GovernmentDetails />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/employees/:id" element={<EmpDetails />} />
              <Route path="/logs" element={<LogsListPage/>}/>
              <Route path="/complaints" element={<Complaints/>} />
              <Route path="/complaints/:id" element={<CompsDetails />} />
            </Route>
          </Route>
        </Routes>

      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
