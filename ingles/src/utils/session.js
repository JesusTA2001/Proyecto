const TOKEN_KEY = 'token';
const USER_KEY = 'currentUser';

/** Retrieve the auth token scoped to the current browser tab. */
export function getSessionToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY);
  } catch (e) {
    return null;
  }
}

/** Persist the auth token in the current browser tab's sessionStorage. */
export function setSessionToken(token) {
  try {
    sessionStorage.setItem(TOKEN_KEY, token);
  } catch (e) {}
}

/** Retrieve the parsed currentUser object for the current browser tab, or null. */
export function getCurrentUser() {
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

/** Persist the currentUser object in the current browser tab's sessionStorage. */
export function setCurrentUser(user) {
  try {
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (e) {}
}

/** Clear both token and currentUser for the current browser tab. */
export function clearSession() {
  try {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
  } catch (e) {}
}
