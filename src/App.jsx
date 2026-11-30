import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Laboratories from "./pages/Laboratories";
import Assignments from "./pages/Assignments";
import Profile from "./pages/Profile";

import AdminRoute from "./components/AdminRoute";

import AdminDashboard from "./pages/admin/AdminDashboard";
import Computers from "./pages/admin/Computers";
import Peripherals from "./pages/admin/Peripherals";
import AssignmentMonitor from "./pages/admin/AssignmentMonitor";
import UserManagement from "./pages/admin/UserManagement";

import MainLayout from "./components/MainLayout";
import "./index.css";

// Proteger las rutas que requieren iniciar sesión.
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return user ? children : <Navigate to="/login" replace />;
};

// Permitir My Session solamente a usuarios USER.
const UserRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  const userRole = String(user?.rol || user?.role || "")
    .toUpperCase();

  return userRole === "ADMIN"
    ? <Navigate to="/" replace />
    : children;
};

// Redirigir usuarios que ya iniciaron sesión.
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return user ? <Navigate to="/" replace /> : children;
};

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      {/* Forgot Password */}
      <Route
        path="/forgot-password"
        element={
          <PublicRoute>
            <ForgotPassword />
          </PublicRoute>
        }
      />

      {/* Protected routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />

        <Route
          path="laboratories"
          element={<Laboratories />}
        />

        {/* My Session: only for regular users */}
        <Route
          path="assignments"
          element={
            <UserRoute>
              <Assignments />
            </UserRoute>
          }
        />

        <Route
          path="profile"
          element={<Profile />}
        />

        {/* Administrator routes */}
        <Route
          path="admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="admin/computers"
          element={
            <AdminRoute>
              <Computers />
            </AdminRoute>
          }
        />

        <Route
          path="admin/peripherals"
          element={
            <AdminRoute>
              <Peripherals />
            </AdminRoute>
          }
        />

        <Route
          path="admin/assignments"
          element={
            <AdminRoute>
              <AssignmentMonitor />
            </AdminRoute>
          }
        />

        <Route
          path="admin/users"
          element={
            <AdminRoute>
              <UserManagement />
            </AdminRoute>
          }
        />
      </Route>

      {/* Not found */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
