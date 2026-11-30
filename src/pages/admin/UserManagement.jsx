import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Users,
  UserRound,
} from "lucide-react";

import {
  getUsers,
  getUserById,
} from "../../services/adminService";

import "../../styles/admin/user-management.css";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getUsers();

      setUsers(
        Array.isArray(data) ? data : data.users || []
      );
    } catch (err) {
      setError(err.message || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const openUserDetail = async (id) => {
    try {
      setDetailLoading(true);
      setError("");

      const data = await getUserById(id);

      setSelectedUser(data.user || data);
    } catch (err) {
      setError(err.message || "Unable to load user details.");
    } finally {
      setDetailLoading(false);
    }
  };

  const filteredUsers = users.filter((user) => {
    const term = search.toLowerCase();

    const matchesSearch =
      user.nombre?.toLowerCase().includes(term) ||
      user.email?.toLowerCase().includes(term) ||
      user.matricula?.toLowerCase().includes(term);

    const matchesRole =
      !filterRole || user.rol === filterRole;

    return matchesSearch && matchesRole;
  });

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString();
  };

  return (
    <section className="user-management-page">

      <div className="user-management-heading">
        <div>
          <h2>User Management</h2>
          <p>View and manage registered system users.</p>
        </div>

        <button
          type="button"
          className="user-refresh"
          onClick={loadUsers}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="user-error">{error}</div>
      )}

      <div className="user-summary">
        <div className="user-summary-icon">
          <Users size={23} />
        </div>

        <div>
          <span>Total Registered Users</span>
          <strong>{users.length}</strong>
        </div>
      </div>

      <div className="user-toolbar">
        <div className="user-search">
          <Search size={18} />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, email or student ID..."
          />
        </div>

        <select
          value={filterRole}
          onChange={(event) => setFilterRole(event.target.value)}
        >
          <option value="">All roles</option>
          <option value="ADMIN">Administrator</option>
          <option value="USER">User</option>
        </select>
      </div>

      <div className="user-table-card">

        <div className="user-table-heading">
          <div>
            <h3>Registered Users</h3>
            <p>{filteredUsers.length} users found</p>
          </div>
        </div>

        {loading ? (
          <div className="user-empty">Loading users...</div>
        ) : filteredUsers.length === 0 ? (
          <div className="user-empty">
            <Users size={35} />
            <strong>No users found</strong>
            <span>Try changing your search or filters.</span>
          </div>
        ) : (
          <div className="user-table-scroll">
            <table className="user-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Student ID</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Member Since</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="user-name-cell">
                        <div className="user-table-avatar">
                          <UserRound size={18} />
                        </div>

                        <strong>{user.nombre}</strong>
                      </div>
                    </td>

                    <td>{user.matricula || "—"}</td>
                    <td>{user.email}</td>

                    <td>
                      <span
                        className={`user-role ${user.rol?.toLowerCase()}`}
                      >
                        {user.rol}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`user-status ${
                          user.activo ? "active" : "inactive"
                        }`}
                      >
                        {user.activo ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>{formatDate(user.createdAt)}</td>

                    <td>
                      <button
                        type="button"
                        className="user-view-button"
                        onClick={() => openUserDetail(user.id)}
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {(selectedUser || detailLoading) && (
        <div className="user-detail-overlay">
          <div className="user-detail-modal">

            <div className="user-detail-heading">
              <div>
                <h3>User Details</h3>
                <p>Account information</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {detailLoading ? (
              <div className="user-empty">Loading details...</div>
            ) : (
              <div className="user-detail-content">
                <div className="user-detail-avatar">
                  <UserRound size={30} />
                </div>

                <h4>{selectedUser?.nombre}</h4>

                <div>
                  <span>Email</span>
                  <strong>{selectedUser?.email || "—"}</strong>
                </div>

                <div>
                  <span>Student ID</span>
                  <strong>{selectedUser?.matricula || "—"}</strong>
                </div>

                <div>
                  <span>Role</span>
                  <strong>{selectedUser?.rol || "—"}</strong>
                </div>

                <div>
                  <span>Status</span>
                  <strong>
                    {selectedUser?.activo ? "Active" : "Inactive"}
                  </strong>
                </div>

                <div>
                  <span>Member Since</span>
                  <strong>{formatDate(selectedUser?.createdAt)}</strong>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </section>
  );
};

export default UserManagement;
