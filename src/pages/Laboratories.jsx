import { useEffect, useMemo, useState } from "react";
import {
  Monitor,
  FlaskConical,
  Layers,
  CheckCircle,
  XCircle,
  Wrench,
  X,
  RefreshCw,
} from "lucide-react";

import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";
import "../styles/laboratories.css";

// Only laboratories returned by the API are allowed.
const allowedLabs = ["Lab-A", "Lab-B", "Redes"];

const Laboratories = () => {
  const { user } = useAuth();

  const [computers, setComputers] = useState([]);
  const [laboratories, setLaboratories] = useState([]);
  const [selectedLab, setSelectedLab] = useState("Lab-A");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Estado del modal de asignación
  const [selectedComputer, setSelectedComputer] = useState(null);
  const [materia, setMateria] = useState("");
  const [horasUso, setHorasUso] = useState("2");
  const [assigning, setAssigning] = useState(false);

  // Load computers and laboratories from the API
  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [computerData, labData] = await Promise.all([
        api("/api/labs/computers"),
        api("/api/labs/computers/labs"),
      ]);

      const computerList = Array.isArray(computerData)
        ? computerData
        : computerData.computers || computerData.data || [];

      const labList = Array.isArray(labData)
        ? labData
        : labData.laboratorios || labData.labs || labData.data || [];

      // Keep only the laboratories returned by the API.
      const normalizedLabs = labList
        .map((lab) =>
          typeof lab === "string"
            ? lab
            : lab.nombre || lab.laboratorio
        )
        .filter((lab) => allowedLabs.includes(lab));

      setComputers(computerList);
      setLaboratories(normalizedLabs);

      // Select the first available laboratory.
      if (normalizedLabs.length > 0) {
        setSelectedLab((current) =>
          normalizedLabs.includes(current)
            ? current
            : normalizedLabs[0]
        );
      } else {
        setSelectedLab("");
      }
    } catch (err) {
      console.error("Error loading laboratories:", err);
      setError(
        err.message || "Unable to load computer laboratories."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filter computers by selected laboratory
  const filteredComputers = useMemo(() => {
    return computers.filter(
      (computer) => computer.laboratorio === selectedLab
    );
  }, [computers, selectedLab]);

  // Calculate statistics for the selected laboratory
  const statistics = useMemo(() => {
    return {
      available: filteredComputers.filter(
        (computer) => computer.estatus === "DISPONIBLE"
      ).length,

      occupied: filteredComputers.filter(
        (computer) => computer.estatus === "OCUPADA"
      ).length,

      maintenance: filteredComputers.filter(
        (computer) => computer.estatus === "MANTENIMIENTO"
      ).length,
    };
  }, [filteredComputers]);

  // Status information
  const getStatus = (status) => {
    switch (status) {
      case "DISPONIBLE":
        return {
          label: "Available",
          className: "status-available",
          icon: CheckCircle,
        };

      case "OCUPADA":
        return {
          label: "Occupied",
          className: "status-occupied",
          icon: XCircle,
        };

      case "MANTENIMIENTO":
        return {
          label: "Maintenance",
          className: "status-maintenance",
          icon: Wrench,
        };

      default:
        return {
          label: status || "Unknown",
          className: "status-unknown",
          icon: Monitor,
        };
    }
  };

  // Laboratory selector icons
  const getLabIcon = (lab) => {
    if (lab === "Redes") {
      return Layers;
    }

    return Monitor;
  };

  // Open assignment modal
  const handleSelectComputer = (computer) => {
    if (computer.estatus !== "DISPONIBLE") return;

    setSelectedComputer(computer);
    setMateria("");
    setHorasUso("2");
    setError("");
    setSuccess("");
  };

  // Close assignment modal
  const closeAssignmentModal = () => {
    if (assigning) return;

    setSelectedComputer(null);
    setMateria("");
    setHorasUso("2");
  };

  // Create computer assignment
  const handleAssignment = async (event) => {
    event.preventDefault();

    if (!selectedComputer) return;

    if (!materia.trim()) {
      setError("Please enter the subject.");
      return;
    }

    const parsedHours = Number(horasUso);

    if (
      !Number.isInteger(parsedHours) ||
      parsedHours < 1 ||
      parsedHours > 12
    ) {
      setError("Usage time must be between 1 and 12 hours.");
      return;
    }

    const userId = user?.id ?? user?.userId;

    if (userId === undefined || userId === null) {
      setError("Could not identify the authenticated user.");
      return;
    }

    try {
      setAssigning(true);
      setError("");
      setSuccess("");

      await api("/api/labs/assignments", {
        method: "POST",
        body: JSON.stringify({
          computerId: selectedComputer.id,
          userId,
          materia: materia.trim(),
          horasUso: parsedHours,
        }),
      });

      setSuccess(
        `Computer ${selectedComputer.numeroInventario} assigned successfully!`
      );

      setSelectedComputer(null);
      setMateria("");
      setHorasUso("2");

      await loadData();
    } catch (err) {
      console.error("Error assigning computer:", err);
      setError(
        err.message || "Could not assign the selected computer."
      );
    } finally {
      setAssigning(false);
    }
  };

  return (
    <div className="laboratories-page">

      {/* Success and error messages */}
      {success && (
        <div className="laboratory-feedback success">
          {success}
        </div>
      )}

      {error && (
        <div className="laboratory-feedback error">
          {error}
        </div>
      )}

      {/* Laboratory selector and catalog */}
      <section className="laboratories-panel">

        {/* Select a laboratory */}
        <div className="laboratory-selector">
          <h2>
            <FlaskConical size={17} />
            Select a Laboratory
          </h2>

          <div className="laboratory-tabs">
            {laboratories.map((lab) => {
              const Icon = getLabIcon(lab);

              return (
                <button
                  type="button"
                  key={lab}
                  className={`laboratory-tab ${
                    selectedLab === lab ? "active" : ""
                  }`}
                  onClick={() => setSelectedLab(lab)}
                >
                  <Icon size={16} />
                  <span>{lab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Status overview */}
        <div className="laboratory-statistics">
          <article className="laboratory-stat available">
            <div className="laboratory-stat-heading">
              <CheckCircle size={15} />
              <span>Available</span>
            </div>

            <strong>
              {loading ? "..." : statistics.available}
            </strong>
          </article>

          <article className="laboratory-stat occupied">
            <div className="laboratory-stat-heading">
              <XCircle size={15} />
              <span>Occupied</span>
            </div>

            <strong>
              {loading ? "..." : statistics.occupied}
            </strong>
          </article>

          <article className="laboratory-stat maintenance">
            <div className="laboratory-stat-heading">
              <Wrench size={15} />
              <span>Maintenance</span>
            </div>

            <strong>
              {loading ? "..." : statistics.maintenance}
            </strong>
          </article>
        </div>

        {/* Computer catalog */}
        <div className="laboratory-computer-grid">
          {loading ? (
            <div className="laboratory-message">
              <RefreshCw size={20} />
              Loading computers...
            </div>
          ) : error && computers.length === 0 ? (
            <div className="laboratory-message laboratory-error">
              <p>{error}</p>

              <button type="button" onClick={loadData}>
                Try Again
              </button>
            </div>
          ) : filteredComputers.length === 0 ? (
            <div className="laboratory-message">
              No computers found in this laboratory.
            </div>
          ) : (
            filteredComputers.map((computer) => {
              const status = getStatus(computer.estatus);
              const StatusIcon = status.icon;
              const isAvailable =
                computer.estatus === "DISPONIBLE";

              return (
                <article
                  className={`laboratory-computer-card ${
                    isAvailable ? "computer-selectable" : ""
                  }`}
                  key={computer.id}
                  role={isAvailable ? "button" : undefined}
                  tabIndex={isAvailable ? 0 : undefined}
                  aria-label={
                    isAvailable
                      ? `Assign ${computer.numeroInventario}`
                      : undefined
                  }
                  onClick={() => handleSelectComputer(computer)}
                  onKeyDown={(event) => {
                    if (
                      isAvailable &&
                      (event.key === "Enter" || event.key === " ")
                    ) {
                      event.preventDefault();
                      handleSelectComputer(computer);
                    }
                  }}
                >
                  <div className="computer-card-icon">
                    <Monitor size={27} strokeWidth={1.8} />
                  </div>

                  <div className="computer-card-information">
                    <h3>{computer.numeroInventario}</h3>

                    <p className="computer-specifications">
                      {computer.especificaciones ||
                        "Specifications unavailable"}
                    </p>

                    <p className="computer-laboratory-name">
                      {computer.laboratorio}
                    </p>
                  </div>

                  <div
                    className={`computer-card-status ${status.className}`}
                  >
                    <StatusIcon size={11} />
                    <span>{status.label}</span>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      {/* Computer assignment modal */}
      {selectedComputer && (
        <div
          className="lab-assignment-modal-overlay"
          onClick={closeAssignmentModal}
        >
          <section
            className="lab-assignment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="assignment-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lab-assignment-modal-header">
              <div>
                <h2 id="assignment-modal-title">
                  Assign Computer
                </h2>
                <p>Enter your assignment information.</p>
              </div>

              <button
                type="button"
                className="lab-assignment-modal-close"
                onClick={closeAssignmentModal}
                disabled={assigning}
                aria-label="Close modal"
              >
                <X size={22} />
              </button>
            </div>

            <div className="lab-assignment-selected-computer">
              <Monitor size={27} />

              <div>
                <strong>
                  {selectedComputer.numeroInventario}
                </strong>
                <span>{selectedComputer.laboratorio}</span>
              </div>
            </div>

            <form onSubmit={handleAssignment}>
              <div className="lab-assignment-form-group">
                <label htmlFor="assignment-subject">
                  Subject
                </label>

                <input
                  id="assignment-subject"
                  type="text"
                  placeholder="Example: Web Development"
                  value={materia}
                  onChange={(event) =>
                    setMateria(event.target.value)
                  }
                  maxLength={100}
                  required
                />
              </div>

              <div className="lab-assignment-form-group">
                <label htmlFor="assignment-hours">
                  Usage Time
                </label>

                <select
                  id="assignment-hours"
                  value={horasUso}
                  onChange={(event) =>
                    setHorasUso(event.target.value)
                  }
                  required
                >
                  {Array.from({ length: 12 }, (_, index) => (
                    <option
                      key={index + 1}
                      value={index + 1}
                    >
                      {index + 1} {index === 0 ? "hour" : "hours"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lab-assignment-modal-actions">
                <button
                  type="button"
                  className="lab-assignment-cancel-button"
                  onClick={closeAssignmentModal}
                  disabled={assigning}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="lab-assignment-submit-button"
                  disabled={assigning}
                >
                  {assigning
                    ? "Assigning..."
                    : "Confirm Assignment"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
};

export default Laboratories;