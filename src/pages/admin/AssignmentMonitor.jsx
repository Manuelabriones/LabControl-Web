import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Clock,
  Monitor,
  X,
} from "lucide-react";

import {
  getAssignments,
  releaseAssignment,
} from "../../services/adminService";

import "../../styles/admin/assignment-monitor.css";

const AssignmentMonitor = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);
  const [reportFailure, setReportFailure] = useState(false);
  const [failureDescription, setFailureDescription] = useState("");

  const loadAssignments = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAssignments();

      setAssignments(
        Array.isArray(data) ? data : data.assignments || []
      );
    } catch (err) {
      setError(err.message || "Unable to load assignments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAssignments();
  }, []);

  const openReleaseModal = (assignment) => {
    setSelected(assignment);
    setReportFailure(false);
    setFailureDescription("");
    setShowModal(true);
  };

  const handleRelease = async (event) => {
    event.preventDefault();

    if (!selected) return;

    if (
      reportFailure &&
      failureDescription.trim().length < 5
    ) {
      setError("Failure description must contain at least 5 characters.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await releaseAssignment(selected.assignmentId, {
        reporteFalla: reportFailure,
        descripcionFalla: reportFailure
          ? failureDescription.trim()
          : "",
      });

      setShowModal(false);
      setSelected(null);

      await loadAssignments();
    } catch (err) {
      setError(err.message || "Unable to release equipment.");
    } finally {
      setSaving(false);
    }
  };

  const activeAssignments = assignments.filter(
    (item) => item.estatus === "ASIGNADA"
  );

  const filteredAssignments = activeAssignments.filter((item) => {
    const term = search.toLowerCase();

    return (
      item.pc?.toLowerCase().includes(term) ||
      item.usuario?.toLowerCase().includes(term) ||
      item.matricula?.toLowerCase().includes(term) ||
      item.laboratorio?.toLowerCase().includes(term)
    );
  });

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleString();
  };

  return (
    <section className="assignment-monitor-page">

      <div className="assignment-monitor-heading">
        <div>
          <h2>Assignment Monitor</h2>
          <p>Monitor and manage active computer assignments.</p>
        </div>

        <button
          type="button"
          className="assignment-refresh"
          onClick={loadAssignments}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="assignment-error">{error}</div>
      )}

      <div className="assignment-summary">
        <div>
          <span>Active Assignments</span>
          <strong>{activeAssignments.length}</strong>
        </div>

        <div>
          <span>Reported Failures</span>
          <strong>
            {activeAssignments.filter((item) => item.reporteFalla).length}
          </strong>
        </div>
      </div>

      <div className="assignment-search">
        <Search size={18} />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search computer, user, ID or laboratory..."
        />
      </div>

      <div className="assignment-table-card">
        <div className="assignment-table-heading">
          <div>
            <h3>Active Assignments</h3>
            <p>{filteredAssignments.length} assignments found</p>
          </div>
        </div>

        {loading ? (
          <div className="assignment-empty">
            Loading assignments...
          </div>
        ) : filteredAssignments.length === 0 ? (
          <div className="assignment-empty">
            <Clock size={35} />
            <strong>No active assignments</strong>
            <span>There are no assignments matching your search.</span>
          </div>
        ) : (
          <div className="assignment-table-scroll">
            <table className="assignment-table">
              <thead>
                <tr>
                  <th>Computer</th>
                  <th>Laboratory</th>
                  <th>User</th>
                  <th>Subject</th>
                  <th>Start</th>
                  <th>Estimated End</th>
                  <th>Failure</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredAssignments.map((item) => (
                  <tr key={item.assignmentId}>
                    <td>
                      <strong>{item.pc}</strong>
                    </td>

                    <td>{item.laboratorio}</td>

                    <td>
                      <strong>{item.usuario}</strong>
                      <small>{item.matricula}</small>
                    </td>

                    <td>{item.materia}</td>

                    <td>{formatDate(item.inicio)}</td>

                    <td>{formatDate(item.finEstimado)}</td>

                    <td>
                      <span
                        className={`assignment-failure ${
                          item.reporteFalla ? "reported" : "none"
                        }`}
                      >
                        {item.reporteFalla ? "Reported" : "None"}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="assignment-release-button"
                        onClick={() => openReleaseModal(item)}
                      >
                        Release
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && selected && (
        <div className="assignment-modal-overlay">
          <div className="assignment-modal">

            <div className="assignment-modal-header">
              <div>
                <h3>Force Release Equipment</h3>
                <p>Confirm the release of this assignment.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="assignment-selected">
              <Monitor size={22} />

              <div>
                <strong>{selected.pc}</strong>
                <span>{selected.usuario} · {selected.laboratorio}</span>
              </div>
            </div>

            <form onSubmit={handleRelease}>
              <label className="assignment-checkbox">
                <input
                  type="checkbox"
                  checked={reportFailure}
                  onChange={(event) =>
                    setReportFailure(event.target.checked)
                  }
                />

                <span>Report equipment failure</span>
              </label>

              {reportFailure && (
                <label className="assignment-description">
                  Failure Description
                  <textarea
                    value={failureDescription}
                    onChange={(event) =>
                      setFailureDescription(event.target.value)
                    }
                    placeholder="Describe the equipment failure..."
                    minLength={5}
                    required
                  />

                  <small>Minimum 5 characters.</small>
                </label>
              )}

              <div className="assignment-modal-actions">
                <button
                  type="button"
                  className="assignment-cancel"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="assignment-confirm"
                  disabled={
                    saving ||
                    (reportFailure && failureDescription.trim().length < 5)
                  }
                >
                  {saving ? "Releasing..." : "Confirm Release"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};

export default AssignmentMonitor;
