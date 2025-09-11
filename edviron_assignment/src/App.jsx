import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import { DashboardLayout } from "./components/DashboardLayout";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import  LoginForm from "./components/auth/LoginForm" // Changed to named import
import { Dashboard } from "./pages/Dashboard";
import  Schools  from "./pages/Schools";
import  StatusCheck  from "./pages/StatusCheck";
import SignUpPage from "./components/auth/SignUp" // Corrected import to match export
import "./App.css";

function AdminRoutes() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/schools" element={<Schools />} />
        <Route path="/status-check" element={<StatusCheck />} />
      </Routes>
    </DashboardLayout>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} 
              /> 
              <Route path="/signup" element={<SignUpPage/>} />
              <Route 
                path="/login" 
                element={
                  <div className="min-h-screen flex items-center justify-center p-4">
                    <LoginForm />
                  </div>
                } 
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["user", "admin"]}>
                    <Dashboard />
                  </ProtectedRoute>

                }

              />
              {/* Dashboards */}
        <Route path="/admin/dashboard" element={<Dashboard/>} />
        <Route path='/admin/schools' element={<Schools/>} />
        <Route path='/admin/status-check' element={<StatusCheck/>} />
        <Route path="/trustee/dashboard" element={<Dashboard />} />
        <Route path="/student/dashboard" element={<Dashboard />} />
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminRoutes />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<LoginForm />} />
            </Routes>
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;