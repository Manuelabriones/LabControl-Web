import { useEffect, useState } from "react";
import {
  Monitor,
  Keyboard,
  Users,
  Activity,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import {
  getComputers,
  getPeripherals,
  getAssignments,
  getUsers,
} from "../../services/adminService";

import "../../styles/admin/admin-dashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    computers: 0,
    available: 0,
    occupied: 0,
    maintenance: 0,
    peripherals: 0,
    assignments: 0,
    users: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        computersData,
        peripheralsData,
        assignmentsData,
        usersData,
      ] = await Promise.all([
        getComputers(),
        getPeripherals(),
        getAssignments(),
        getUsers(),
      ]);

      const computers = Array.isArray(computersData)
        ? computersData
        : computersData.computers || [];

      const peripherals = Array.isArray(peripheralsData)
        ? peripheralsData
        : peripheralsData.equipment || [];

      const assignments = Array.isArray(assignmentsData)
        ? assignmentsData
        : assignmentsData.assignments || [];

      const users = Array.isArray(usersData)
        ? usersData
        : usersData.users || [];

      setStats({
        computers: computers.length,
        available: computers.filter(
          (item) => item.estatus === "DISPONIBLE"
        ).length,
        occupied: computers.filter(
          (item) => item.estatus === "OCUPADA"
        ).length,
        maintenance: computers.filter(
          (item) => item.estatus === "MANTENIMIENTO"
        ).length,
        peripherals: peripherals.length,
        assignments: assignments.filter(
          (item) => item.estatus === "ASIGNADA"
        ).length,
        users: users.length,
      });
    } catch (err) {
      setError(
        err.message || "Unable to load administrator dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const cards = [
    {
      title: "Total Computers",
      value: stats.computers,
      icon: Monitor,
      color: "blue",
    },
    {
      title: "Available Computers",
      value: stats.available,
      icon: Activity,
      color: "green",
    },
    {
      title: "Occupied Computers",
      value: stats.occupied,
      icon: Monitor,
      color: "orange",
    },
    {
      title: "In Maintenance",
      value: stats.maintenance,
      icon: AlertCircle,
      color: "red",
    },
    {
      title: "Peripherals",
      value: stats.peripherals,
      icon: Keyboard,
      color: "purple",
    },
    {
      title: "Active Assignments",
      value: stats.assignments,
      icon: Activity,
      color: "cyan",
    },
    {
      title: "Registered Users",
      value: stats.users,
      icon: Users,
      color: "indigo",
    },
  ];

  if (loading) {
    return (
      <div className="admin-loading">
        Loading administrator dashboard...
      </div>
    );
  }

  return (
    <section className="admin-dashboard">

      <div className="admin-welcome">
        <div>
          <span className="admin-eyebrow">
            SYSTEM ADMINISTRATION
          </span>

          <h2>Welcome, Administrator</h2>

          <p>
            Monitor and manage your computer laboratories
            from one place.
          </p>
        </div>

        <button
          className="admin-refresh"
          onClick={loadDashboard}
          type="button"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="admin-error">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <div className="admin-stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <article
              className="admin-stat-card"
              key={card.title}
            >
              <div className={`admin-stat-icon ${card.color}`}>
                <Icon size={22} />
              </div>

              <div>
                <span>{card.title}</span>
                <strong>{card.value}</strong>
              </div>
            </article>
          );
        })}
      </div>

      <div className="admin-overview">
        <div className="admin-overview-heading">
          <div>
            <h3>Laboratory Overview</h3>
            <p>Current computer status</p>
          </div>
        </div>

        <div className="admin-status-list">
          <div>
            <span className="status-dot available"></span>
            <span>Available</span>
            <strong>{stats.available}</strong>
          </div>

          <div>
            <span className="status-dot occupied"></span>
            <span>Occupied</span>
            <strong>{stats.occupied}</strong>
          </div>

          <div>
            <span className="status-dot maintenance"></span>
            <span>Maintenance</span>
            <strong>{stats.maintenance}</strong>
          </div>
        </div>
      </div>

    </section>
  );
};

export default AdminDashboard;
