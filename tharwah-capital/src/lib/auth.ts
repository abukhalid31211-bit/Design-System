import { getStorage, setStorage, removeStorage, KEYS } from './store';

export function saveAdminSession(session: any) { setStorage(KEYS.ADMIN_SESSION, session); }
export function clearAdminSession() { removeStorage(KEYS.ADMIN_SESSION); }
export function getAdminSession() { return getStorage(KEYS.ADMIN_SESSION); }
export function isAdminAuthed() { return !!getAdminSession(); }

export function saveClientSession(session: any) { setStorage(KEYS.CLIENT_SESSION, session); }
export function clearClientSession() { removeStorage(KEYS.CLIENT_SESSION); }
export function getClientSession() { return getStorage(KEYS.CLIENT_SESSION); }
export function isClientAuthed() { return !!getClientSession(); }
