import { useEffect, useState } from "react";
import { Plus, Search, RefreshCw, Monitor, X } from "lucide-react";

import {
  getComputers,
  getLabs,
  createComputer,
  updateComputer,
} from "../../services/adminService";

import "../../styles/admin/computers.css";

const Computers = () => {
  const [computers, setComputers] = useState([]);
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterLab, setFilterLab] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const initialForm = {
    numeroInventario: "",
    laboratorio: "",
    especificaciones: "",
    perifericosIncluidos: "",
  };

  const [form, setForm] = useState(initialForm);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [computerData, labData] = await Promise.all([
        getComputers(),
        getLabs(),
      ]);

      setComputers(
        Array.isArray(computerData)
          ? computerData
          : computerData.computers || []
      );

      setLabs(Array.isArray(labData) ? labData : []);
    } catch (err) {
      setError(err.message || "Unable to load computers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      await createComputer({
        numeroInventario: form.numeroInventario.trim(),
        laboratorio: form.laboratorio,
        especificaciones: form.especificaciones.trim(),
        perifericosIncluidos: form.perifericosIncluidos
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      });

      setForm(initialForm);
      setShowForm(false);
      await loadData();
    } catch (err) {
      setError(err.message || "Unable to register computer.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatus = async (computer) => {
    const nextStatus =
      computer.estatus === "MANTENIMIENTO"
        ? "DISPONIBLE"
        : "MANTENIMIENTO";

    const confirmed = window.confirm(
      `Change ${computer.numeroInventario} to ${nextStatus}?`
    );

    if (!confirmed) return;

    try {
      setError("");

      await updateComputer(computer.id, {
        estatus: nextStatus,
      });

      await loadData();
    } catch (err) {
      setError(err.message || "Unable to update computer.");
    }
  };

  const filteredComputers = computers.filter((computer) => {
    const matchesSearch =
      computer.numeroInventario
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      computer.especificaciones
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      !filterStatus || computer.estatus === filterStatus;

    const matchesLab =
      !filterLab || computer.laboratorio === filterLab;

    return matchesSearch && matchesStatus && matchesLab;
  });

  return (
    <section className="computers-page">

      <div className="computers-heading">
        <div>
          <h2>Computer Inventory</h2>
          <p>Register and manage laboratory computers.</p>
        </div>

        <button
          type="button"
          className="computer-add-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Register Computer
        </button>
      </div>

      {error && (
        <div className="computer-error">{error}</div>
      )}

      {showForm && (
        <div className="computer-modal-overlay">
          <div className="computer-modal">

            <div className="computer-modal-header">
              <div>
                <h3>Register Computer</h3>
                <p>Enter the equipment information.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Inventory Number
                <input
                  name="numeroInventario"
                  value={form.numeroInventario}
                  onChange={handleChange}
                  placeholder="UTR-PC-01"
                  required
                />
              </label>

              <label>
                Laboratory
                <select
                  name="laboratorio"
                  value={form.laboratorio}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select laboratory</option>

                  {labs.map((lab) => (
                    <option key={lab} value={lab}>
                      {lab}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Specifications
                <textarea
                  name="especificaciones"
                  value={form.especificaciones}
                  onChange={handleChange}
                  placeholder="Core i7, 16GB RAM..."
                  required
                />
              </label>

              <label>
                Included Peripherals
                <input
                  name="perifericosIncluidos"
                  value={form.perifericosIncluidos}
                  onChange={handleChange}
                  placeholder="Monitor, Keyboard, Mouse"
                />
                <small>Separate peripherals with commas.</small>
              </label>

              <div className="computer-form-actions">
                <button
                  type="button"
                  className="computer-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="computer-save"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Computer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="computers-filters">

        <div className="computer-search">
          <Search size={18} />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search inventory or specifications..."
          />
        </div>

        <select
          value={filterLab}
          onChange={(event) => setFilterLab(event.target.value)}
        >
          <option value="">All laboratories</option>

          {labs.map((lab) => (
            <option key={lab} value={lab}>
              {lab}
            </option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(event) => setFilterStatus(event.target.value)}
        >
          <option value="">All statuses</option>
          <option value="DISPONIBLE">Available</option>
          <option value="OCUPADA">Occupied</option>
          <option value="MANTENIMIENTO">Maintenance</option>
        </select>

        <button
          type="button"
          className="computer-refresh"
          onClick={loadData}
          title="Refresh"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="computers-table-card">

        <div className="computers-table-heading">
          <div>
            <h3>Registered Computers</h3>
            <p>{filteredComputers.length} computers found</p>
          </div>
        </div>

        {loading ? (
          <div className="computer-empty">Loading computers...</div>
        ) : filteredComputers.length === 0 ? (
          <div className="computer-empty">
            <Monitor size={35} />
            <strong>No computers found</strong>
            <span>Try changing your filters.</span>
          </div>
        ) : (
          <div className="computer-table-scroll">
            <table className="computer-table">
              <thead>
                <tr>
                  <th>Inventory</th>
                  <th>Laboratory</th>
                  <th>Specifications</th>
                  <th>Peripherals</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredComputers.map((computer) => (
                  <tr key={computer.id}>
                    <td>
                      <strong>{computer.numeroInventario}</strong>
                    </td>

                    <td>{computer.laboratorio}</td>

                    <td>{computer.especificaciones}</td>

                    <td>
                      {computer.perifericosIncluidos?.join(", ") || "—"}
                    </td>

                    <td>
                      <span
                        className={`computer-status ${computer.estatus?.toLowerCase()}`}
                      >
                        {computer.estatus}
                      </span>
                    </td>

                    <td>
                      {computer.estatus !== "OCUPADA" && (
                        <button
                          type="button"
                          className="computer-status-action"
                          onClick={() => handleStatus(computer)}
                        >
                          {computer.estatus === "MANTENIMIENTO"
                            ? "Enable"
                            : "Maintenance"}
                        </button>
                      )}

                      {computer.estatus === "OCUPADA" && "In use"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </section>
  );
};

export default Computers;
