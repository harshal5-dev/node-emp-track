import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import LoginLanding from "./pages/LoginLanding";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import Employee from "./pages/Employee";
import Leave from "./pages/Leave";
import PlaySlips from "./pages/PaySlips";
import Settings from "./pages/Settings";
import PrintPayslip from "./pages/PrintPayslip";
import LoginForm from "./components/LoginForm";

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginLanding />} />
      <Route
        path="/login/admin"
        element={
          <LoginForm
            role="admin"
            title="Admin Portal"
            subtitle="Login to manage the organization"
          />
        }
      />
      <Route
        path="/login/employee"
        element={
          <LoginForm
            role="employee"
            title="Employee Portal"
            subtitle="Login to access your account"
          />
        }
      />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/employee" element={<Employee />} />
        <Route path="/leave" element={<Leave />} />
        <Route path="/payslips" element={<PlaySlips />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="/print/payslips/:id" element={<PrintPayslip />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
