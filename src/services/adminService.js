import { api } from "./api";

// ==============================
// COMPUTADORAS
// ==============================

// Obtener todas las computadoras
export const getComputers = (params = {}) => {
  const query = new URLSearchParams(params).toString();

  return api(
    `/api/labs/computers${query ? `?${query}` : ""}`
  );
};

// Registrar computadora
export const createComputer = (computerData) => {
  return api("/api/labs/computers", {
    method: "POST",
    body: JSON.stringify(computerData),
  });
};

// Editar computadora
export const updateComputer = (id, computerData) => {
  return api(`/api/labs/computers/${id}`, {
    method: "PATCH",
    body: JSON.stringify(computerData),
  });
};

// Obtener laboratorios existentes
export const getLabs = () => {
  return api("/api/labs/computers/labs");
};

// ==============================
// PERIFÉRICOS
// ==============================

// Obtener periféricos
export const getPeripherals = (params = {}) => {
  const query = new URLSearchParams(params).toString();

  return api(
    `/api/labs/equipment${query ? `?${query}` : ""}`
  );
};

// Registrar periférico
export const createPeripheral = (peripheralData) => {
  return api("/api/labs/equipment", {
    method: "POST",
    body: JSON.stringify(peripheralData),
  });
};

// Editar periférico
export const updatePeripheral = (id, peripheralData) => {
  return api(`/api/labs/equipment/${id}`, {
    method: "PATCH",
    body: JSON.stringify(peripheralData),
  });
};

// ==============================
// ASIGNACIONES
// ==============================

// Obtener asignaciones
export const getAssignments = (params = {}) => {
  const query = new URLSearchParams(params).toString();

  return api(
    `/api/labs/assignments${query ? `?${query}` : ""}`
  );
};

// Liberar equipo
export const releaseAssignment = (id, releaseData) => {
  return api(`/api/labs/assignments/${id}/release`, {
    method: "PATCH",
    body: JSON.stringify(releaseData),
  });
};

// ==============================
// USUARIOS
// ==============================

// Obtener usuarios
export const getUsers = () => {
  return api("/api/users");
};

// Obtener detalle de usuario
export const getUserById = (id) => {
  return api(`/api/users/${id}`);
};

// Cambiar rol de usuario (USER / ADMIN)
export const updateUserRole = (id, roleData) => {
  return api(`/api/users/${id}/role`, {
    method: "PATCH",
    body: JSON.stringify(roleData),
  });
};

// Activar o desactivar usuario
export const updateUserStatus = (id, statusData) => {
  return api(`/api/users/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify(statusData),
  });
};
