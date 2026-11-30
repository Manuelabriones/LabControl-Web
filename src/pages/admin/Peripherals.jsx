import { useEffect, useState } from "react";
import { Plus, Search, RefreshCw, X, Keyboard } from "lucide-react";

import {
  getPeripherals,
  getLabs,
  createPeripheral,
  updatePeripheral,
} from "../../services/adminService";

import "../../styles/admin/peripherals.css";

const initialForm = {
  tipo: "",
  numeroSerie: "",
  laboratorio: "",
  descripcion: "",
};

const Peripherals = () => {
  const [peripherals, setPeripherals] = useState([]);
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [equipmentData, labData] = await Promise.all([
        getPeripherals(),
        getLabs(),
      ]);

      setPeripherals(
        Array.isArray(equipmentData)
          ? equipmentData
          : equipmentData.equipment || []
      );

      setLabs(Array.isArray(labData) ? labData : []);
    } catch (err) {
      setError(err.message || "Unable to load peripherals.");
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

  const openCreateForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingId(item.id);

    setForm({
      tipo: item.tipo || "",
      numeroSerie: item.numeroSerie || "",
      laboratorio: item.laboratorio || "",
      descripcion: item.descripcion || "",
    });

    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const payload = {
        tipo: form.tipo.trim(),
        numeroSerie: form.numeroSerie.trim(),
        laboratorio: form.laboratorio,
        descripcion: form.descripcion.trim(),
      };

      if (editingId) {
        await updatePeripheral(editingId, payload);
      } else {
        await createPeripheral(payload);
      }

      setShowForm(false);
      setForm(initialForm);
      setEditingId(null);

      await loadData();
    } catch (err) {
      setError(err.message || "Unable to save peripheral.");
    } finally {
      setSaving(false);
    }
  };

  const filteredPeripherals = peripherals.filter((item) => {
    const term = search.toLowerCase();

    return (
      item.tipo?.toLowerCase().includes(term) ||
      item.numeroSerie?.toLowerCase().includes(term) ||
      item.laboratorio?.toLowerCase().includes(term)
    );
  });

  return (
    <section className="peripherals-page">

      <div className="peripherals-heading">
        <div>
          <h2>Peripheral Inventory</h2>
          <p>Register and manage laboratory equipment.</p>
        </div>

        <button
          type="button"
          className="peripheral-add-button"
          onClick={openCreateForm}
        >
          <Plus size={18} />
          Register Peripheral
        </button>
      </div>

      {error && (
        <div className="peripheral-error">{error}</div>
      )}

      {showForm && (
        <div className="peripheral-modal-overlay">
          <div className="peripheral-modal">

            <div className="peripheral-modal-header">
              <div>
                <h3>
                  {editingId ? "Edit Peripheral" : "Register Peripheral"}
                </h3>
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
                Equipment Type
                <input
                  name="tipo"
                  value={form.tipo}
                  onChange={handleChange}
                  placeholder="Projector, Keyboard, Mouse..."
                  required
                />
              </label>

              <label>
                Serial Number
                <input
                  name="numeroSerie"
                  value={form.numeroSerie}
                  onChange={handleChange}
                  placeholder="EPS-12345"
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
                Description
                <textarea
                  name="descripcion"
                  value={form.descripcion}
                  onChange={handleChange}
                  placeholder="Equipment details..."
                />
              </label>

              <div className="peripheral-form-actions">
                <button
                  type="button"
                  className="peripheral-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="peripheral-save"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Peripheral"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="peripherals-toolbar">
        <div className="peripheral-search">
          <Search size={18} />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by type, serial number or laboratory..."
          />
        </div>

        <button
          type="button"
          className="peripheral-refresh"
          onClick={loadData}
          title="Refresh"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="peripherals-table-card">
        <div className="peripherals-table-heading">
          <div>
            <h3>Registered Peripherals</h3>
            <p>{filteredPeripherals.length} items found</p>
          </div>
        </div>

        {loading ? (
          <div className="peripheral-empty">
            Loading peripherals...
          </div>
        ) : filteredPeripherals.length === 0 ? (
          <div className="peripheral-empty">
            <Keyboard size={35} />
            <strong>No peripherals found</strong>
            <span>Register equipment or change your search.</span>
          </div>
        ) : (
          <div className="peripheral-table-scroll">
            <table className="peripheral-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Serial Number</th>
                  <th>Laboratory</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPeripherals.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.tipo}</strong></td>
                    <td>{item.numeroSerie}</td>
                    <td>{item.laboratorio}</td>
                    <td>{item.descripcion || "—"}</td>

                    <td>
                      <span
                        className={`peripheral-status ${item.estatus?.toLowerCase()}`}
                      >
                        {item.estatus}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="peripheral-edit-button"
                        onClick={() => openEditForm(item)}
                      >
                        Edit
                      </button>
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

export default Peripherals;
