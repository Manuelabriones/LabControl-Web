
import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  Monitor,
  LayoutDashboard,
  Box,
  Clock,
  Users,
  Bell,
  UserRound,
  LogOut,
  Computer,
  Keyboard,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const MainLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const displayName =
    user?.nombre ||
    user?.name ||
    user?.nombreCompleto ||
    user?.email ||
    "LabControl User";

  const userRole = String(user?.rol || user?.role || "")
    .toUpperCase();

  const isAdmin = userRole === "ADMIN";

  // Títulos dinámicos según la pantalla actual.
  const pageTitles = {
    "/": {
      title: "Dashboard",
      subtitle: "System Dashboard",
    },
    "/laboratories": {
      title: "Computers",
      subtitle: "Explore available computers",
    },
    "/assignments": {
      title: "My Session",
      subtitle: "Manage your equipment assignment",
    },
    "/profile": {
      title: "My Profile",
      subtitle: "Account Information",
    },
    "/admin": {
      title: "Admin Dashboard",
      subtitle: "Laboratory management overview",
    },
    "/admin/computers": {
      title: "Register Computers",
      subtitle: "Manage laboratory computers",
    },
    "/admin/peripherals": {
      title: "Register Peripherals",
      subtitle: "Manage laboratory equipment",
    },
    "/admin/assignments": {
      title: "Assignment Monitor",
      subtitle: "Monitor active equipment assignments",
    },
    "/admin/users": {
      title: "User Management",
      subtitle: "Manage system users and roles",
    },
  };

  const currentPage =
    pageTitles[location.pathname] || pageTitles["/"];

  // Cerrar sesión.
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Abrir el perfil.
  const handleProfile = () => {
    navigate("/profile");
  };

  const linkClass = ({ isActive }) =>
    `sidebar-link ${isActive ? "active" : ""}`;

  return (
    <div className="app-layout">

      {/* Menú lateral */}
      <aside className="sidebar">

        <div className="sidebar-brand">
          <Monitor size={25} />
          <span>LabControl</span>
        </div>

        <nav className="sidebar-nav">

          {/* General navigation */}
          <NavLink
            to="/"
            end
            className={linkClass}
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/laboratories"
            className={linkClass}
          >
            <Box size={19} />
            <span>Computers</span>
          </NavLink>

          {/* My Session is only available for regular users */}
          {!isAdmin && (
            <NavLink
              to="/assignments"
              className={linkClass}
            >
              <Clock size={19} />
              <span>My Session</span>
            </NavLink>
          )}

          <NavLink
            to="/profile"
            className={linkClass}
          >
            <UserRound size={19} />
            <span>My Profile</span>
          </NavLink>

          {/* Administrator navigation */}
          {isAdmin && (
            <>
              <div className="sidebar-section-title">
                ADMINISTRATION
              </div>

              <NavLink
                to="/admin"
                end
                className={linkClass}
              >
                <ShieldCheck size={19} />
                <span>Admin Dashboard</span>
              </NavLink>

              <NavLink
                to="/admin/computers"
                className={linkClass}
              >
                <Computer size={19} />
                <span>Register Computers</span>
              </NavLink>

              <NavLink
                to="/admin/peripherals"
                className={linkClass}
              >
                <Keyboard size={19} />
                <span>Register Peripherals</span>
              </NavLink>

              <NavLink
                to="/admin/assignments"
                className={linkClass}
              >
                <ClipboardList size={19} />
                <span>Assignment Monitor</span>
              </NavLink>

              <NavLink
                to="/admin/users"
                className={linkClass}
              >
                <Users size={19} />
                <span>User Management</span>
              </NavLink>
            </>
          )}

        </nav>

        {/* Usuario y cierre de sesión */}
        <div className="sidebar-user">

          <div className="sidebar-user-avatar">
            <UserRound size={20} />
          </div>

          <div className="sidebar-user-info">
            <strong title={displayName}>
              {displayName}
            </strong>

            <span>
              {isAdmin ? "Administrator" : "User"}
            </span>
          </div>

          <button
            type="button"
            className="sidebar-logout"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={18} />
          </button>

        </div>
      </aside>

      {/* Área principal */}
      <div className="main-area">

        {/* Encabezado superior */}
        <header className="topbar">

          <div className="topbar-title">
            <h1>{currentPage.title}</h1>
            <p>{currentPage.subtitle}</p>
          </div>

          <div className="topbar-actions">

            <button
              type="button"
              className="notification-button"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

            <button
              type="button"
              className="topbar-avatar"
              onClick={handleProfile}
              title="My Profile"
              aria-label="Open My Profile"
            >
              <UserRound size={20} />
            </button>

          </div>
        </header>

        {/* Contenido de cada página */}
        <main className="main-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default MainLayout;
