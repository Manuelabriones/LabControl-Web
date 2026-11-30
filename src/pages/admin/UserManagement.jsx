import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Users,
  UserRound,
  Pencil,
  UserX,
  UserCheck,
  X,
  Save,
  Eye,
  ShieldCheck,
} from "lucide-react";

import {
  getUsers,
  getUserById,
  updateUserRole,
  updateUserStatus,
} from "../../services/adminService";

import "../../styles/admin/user-management.css";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const [selectedUser, setSelectedUser] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const [editingUser, setEditingUser] = useState(null);
  const [selectedRole, setSelectedRole] = useState("");

  const [saving, setSaving] = useState(false);
  const [changingStatus, setChangingStatus] = useState(null);

  // Automatically dismiss alerts.
  useEffect(() => {
    if (!success && !error) return;

    const timer = setTimeout(() => {
      setSuccess("");
      setError("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [success, error]);

  // Load registered users.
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

  // Open user details.
  const openUserDetail = async (id) => {
    try {
      setDetailLoading(true);
      setSelectedUser(null);
      setError("");

      const data = await getUserById(id);

      setSelectedUser(data.user || data);
    } catch (err) {
      setError(err.message || "Unable to load user details.");
    } finally {
      setDetailLoading(false);
    }
  };

  // Open role editor.
  const openEditModal = (user) => {
    setEditingUser(user);
    setSelectedRole(user.rol || "USER");
    setSelectedUser(null);
    setError("");
    setSuccess("");
  };

  // Close role editor.
  const closeEditModal = () => {
    if (saving) return;

    setEditingUser(null);
    setSelectedRole("");
  };

  // Save role changes.
  const handleUpdateRole = async (event) => {
    event.preventDefault();

    if (!editingUser || !selectedRole) return;

    if (!["USER", "ADMIN"].includes(selectedRole)) {
      setError("Please select a valid role.");
      return;
    }

    if (selectedRole === editingUser.rol) {
      setError("Select a different role before saving.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      // The API receives the role change.
      const response = await updateUserRole(editingUser.id, {
        rol: selectedRole,
      });

      const updatedUser = response.user || response;

      // Update the table immediately.
      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === editingUser.id
            ? {
                ...user,
                ...updatedUser,
                rol: updatedUser.rol || selectedRole,
              }
            : user
        )
      );

      setSelectedUser((current) =>
        current?.id === editingUser.id
          ? {
              ...current,
              ...updatedUser,
              rol: updatedUser.rol || selectedRole,
            }
          : current
      );

      setEditingUser(null);
      setSelectedRole("");

      setSuccess("User role updated successfully!");
    } catch (err) {
      setError(err.message || "Unable to update user role.");
    } finally {
      setSaving(false);
    }
  };

  // Activate or deactivate an account.
  const handleToggleStatus = async (user) => {
    const nextStatus = !user.activo;

    const confirmation = window.confirm(
      nextStatus
        ? `Are you sure you want to reactivate ${user.nombre}'s account?`
        : `Are you sure you want to deactivate ${user.nombre}'s account?`
    );

    if (!confirmation) return;

    try {
      setChangingStatus(user.id);
      setError("");
      setSuccess("");

      const response = await updateUserStatus(user.id, {
        activo: nextStatus,
      });

      const updatedUser = response.user || response;

      setUsers((currentUsers) =>
        currentUsers.map((item) =>
          item.id === user.id
            ? {
                ...item,
                ...updatedUser,
                activo: nextStatus,
              }
            : item
        )
      );

      setSelectedUser((current) =>
        current?.id === user.id
          ? {
              ...current,
              ...updatedUser,
              activo: nextStatus,
            }
          : current
      );

      setSuccess(
        nextStatus
          ? "User account reactivated successfully!"
          : "User account deactivated successfully!"
      );
    } catch (err) {
      setError(
        err.message || "Unable to update account status."
      );
    } finally {
      setChangingStatus(null);
    }
  };

  // Filter users.
  const filteredUsers = users.filter((user) => {
    const term = search.toLowerCase();

    const matchesSearch =
      user.nombre?.toLowerCase().includes(term) ||
      user.email?.toLowerCase().includes(term) ||
      user.matricula?.toLowerCase().includes(term);

    const matchesRole =
      !filterRole || user.rol === filterRole;

    const matchesStatus =
      !filterStatus ||
      (filterStatus === "ACTIVE" && user.activo) ||
      (filterStatus === "INACTIVE" && !user.activo);

    return matchesSearch && matchesRole && matchesStatus;
  });

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString();
  };

  return (
    <section className="user-management-page">

      {/* Success alert */}
      {success && (
        <div className="user-alert user-success-alert" role="alert">
          <UserCheck size={22} />

          <div className="user-alert-content">
            <strong>SUCCESS</strong>
            <p>{success}</p>
          </div>

          <button
            type="button"
            onClick={() => setSuccess("")}
            aria-label="Close alert"
          >
            <X size={19} />
          </button>
        </div>
      )}

      {/* Error alert */}
      {error && (
        <div className="user-alert user-error-alert" role="alert">
          <UserX size={22} />

          <div className="user-alert-content">
            <strong>ERROR</strong>
            <p>{error}</p>
          </div>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Close alert"
          >
            <X size={19} />
          </button>
        </div>
      )}

      {/* Page heading */}
      <div className="user-management-heading">
        <div>
          <h2>User Management</h2>
          <p>View and manage registered system users.</p>
        </div>

        <button
          type="button"
          className="user-refresh"
          onClick={loadUsers}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Summary */}
      <div className="user-summary">
        <div className="user-summary-icon">
          <Users size={23} />
        </div>

        <div>
          <span>Total Registered Users</span>
          <strong>{users.length}</strong>
        </div>
      </div>

      {/* Search and filters */}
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

        <select
          value={filterStatus}
          onChange={(event) => setFilterStatus(event.target.value)}
        >
          <option value="">All statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
      </div>

      {/* Users table */}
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
                  <th>Actions</th>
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
                      <div className="user-action-buttons">
                        <button
                          type="button"
                          className="user-view-button"
                          onClick={() => openUserDetail(user.id)}
                          title="View details"
                          aria-label="View details"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          className="user-edit-button"
                          onClick={() => openEditModal(user)}
                          title="Change role"
                          aria-label="Change role"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className={
                            user.activo
                              ? "user-deactivate-button"
                              : "user-reactivate-button"
                          }
                          onClick={() => handleToggleStatus(user)}
                          disabled={changingStatus === user.id}
                          title={
                            user.activo
                              ? "Deactivate account"
                              : "Reactivate account"
                          }
                          aria-label={
                            user.activo
                              ? "Deactivate account"
                              : "Reactivate account"
                          }
                        >
                          {user.activo ? (
                            <UserX size={16} />
                          ) : (
                            <UserCheck size={16} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User details modal */}
      {(selectedUser || detailLoading) && (
        <div
          className="user-detail-overlay"
          onClick={() => {
            if (!detailLoading) setSelectedUser(null);
          }}
        >
          <div
            className="user-detail-modal"
            onClick={(event) => event.stopPropagation()}
          >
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
                <X size={20} />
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

                <div className="user-detail-actions">
                  <button
                    type="button"
                    className="user-edit-button"
                    onClick={() => openEditModal(selectedUser)}
                  >
                    <ShieldCheck size={16} />
                    Change Role
                  </button>

                  <button
                    type="button"
                    className={
                      selectedUser.activo
                        ? "user-deactivate-button"
                        : "user-reactivate-button"
                    }
                    onClick={() => handleToggleStatus(selectedUser)}
                    disabled={changingStatus === selectedUser.id}
                  >
                    {selectedUser.activo ? (
                      <>
                        <UserX size={16} />
                        Deactivate Account
                      </>
                    ) : (
                      <>
                        <UserCheck size={16} />
                        Reactivate Account
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Change role modal */}
      {editingUser && (
        <div
          className="user-detail-overlay"
          onClick={closeEditModal}
        >
          <div
            className="user-edit-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="user-detail-heading">
              <div>
                <h3>Change User Role</h3>
                <p>Update the permissions of this account.</p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={saving}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdateRole}>
              <div className="user-role-user-info">
                <div className="user-table-avatar">
                  <UserRound size={20} />
                </div>

                <div>
                  <strong>{editingUser.nombre}</strong>
                  <span>{editingUser.email}</span>
                </div>
              </div>

              <div className="user-edit-form-group">
                <label htmlFor="edit-user-role">
                  Account Role
                </label>

                <select
                  id="edit-user-role"
                  value={selectedRole}
                  onChange={(event) =>
                    setSelectedRole(event.target.value)
                  }
                  required
                >
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              <div className="user-role-description">
                {selectedRole === "ADMIN"
                  ? "Administrator: can access administrative functions."
                  : "User: has standard system permissions."}
              </div>

              <div className="user-edit-modal-actions">
                <button
                  type="button"
                  className="user-cancel-edit"
                  onClick={closeEditModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="user-save-edit"
                  disabled={
                    saving || selectedRole === editingUser.rol
                  }
                >
                  <Save size={16} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};

export default UserManagement;
