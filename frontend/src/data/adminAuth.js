const ADMINS_KEY = 'selfiepetti_admins';
const SESSION_KEY = 'selfiepetti_admin_session';
import { apiWrite } from '../api/client';


function read(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function seedOwnerIfNeeded() {
  return read(ADMINS_KEY, []);
}

export function getAllAdmins() {
  seedOwnerIfNeeded();
  return read(ADMINS_KEY, []);
}

export async function login(username, password) {
  try {
    const result = await apiWrite('login', 'POST', { username, password });
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(result.admin));
    return result;
  } catch (error) {
    return { success: false, error: error.message || 'The live API is unavailable.' };
  }
}

export async function setupFirstAdmin(username, password) {
  try {
    await apiWrite('setup-admin', 'POST', { username, password });
    return login(username, password);
  } catch (error) {
    return { success: false, error: error.message || 'Could not create the admin account.' };
  }
}

export function logout() {
  window.sessionStorage.removeItem(SESSION_KEY);
  apiWrite('logout', 'POST', {}).catch(() => {});
}

export function getCurrentAdmin() {
  try {
    return JSON.parse(window.sessionStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

export function addAdmin({ name, email, password }) {
  const admins = getAllAdmins();
  const exists = admins.some((a) => a.email.toLowerCase() === email.trim().toLowerCase());
  if (exists) return { success: false, error: 'An admin with this email already exists.' };

  const newAdmin = {
    id: `admin-${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    password,
    isOwner: false,
    createdAt: new Date().toISOString(),
    lastLogin: null
  };
  write(ADMINS_KEY, [...admins, newAdmin]);
  return { success: true, admin: newAdmin };
}

export function updateAdmin(id, changes, actingAdmin) {
  const admins = getAllAdmins();
  const target = admins.find((a) => a.id === id);
  if (!target) return { success: false, error: 'Admin not found.' };

  const isSelf = actingAdmin.id === id;
  const isOwnerActing = actingAdmin.isOwner;

  // Only the owner can edit other admins. Non-owners may only edit themselves,
  // and cannot grant themselves owner status.
  if (!isSelf && !isOwnerActing) {
    return { success: false, error: 'Only the owner can edit other admin accounts.' };
  }
  if (isSelf && !isOwnerActing && 'isOwner' in changes) {
    delete changes.isOwner;
  }

  const updated = admins.map((a) => (a.id === id ? { ...a, ...changes } : a));
  write(ADMINS_KEY, updated);
  return { success: true };
}

export function deleteAdmin(id, actingAdmin) {
  const admins = getAllAdmins();
  const target = admins.find((a) => a.id === id);
  if (!target) return { success: false, error: 'Admin not found.' };

  if (target.isOwner) {
    return { success: false, error: 'The owner account cannot be deleted.' };
  }
  if (!actingAdmin.isOwner) {
    return { success: false, error: 'Only the owner can delete admin accounts.' };
  }

  write(ADMINS_KEY, admins.filter((a) => a.id !== id));

  if (getCurrentAdmin()?.id === id) logout();
  return { success: true };
}
