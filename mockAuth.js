// ─── Storage keys ─────────────────────────────────────────────────────────────
const USERS_KEY   = "lp_registered_users";  // all registered accounts
const SESSION_KEY = "lp_user";              // currently logged-in user (no password)
const TOKEN_KEY   = "lp_token";             // session token

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getAllUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAllUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {}
}

function createSession(user) {
  // Never store password in session
  const { password: _omit, ...safeUser } = user;
  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  localStorage.setItem(TOKEN_KEY, "lp_jwt_" + Date.now());
  return safeUser;
}

// ─── mockAuth ─────────────────────────────────────────────────────────────────
const mockAuth = {

  // Returns currently logged-in user or null
  getUser() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  // ✅ REGISTER — saves user to localStorage, throws if email already taken
  register(name, email, password, role) {
    if (!name || !email || !password) throw new Error("All fields are required.");

    const users = getAllUsers();
    const already = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (already) throw new Error("An account with this email already exists. Please sign in.");

    const newUser = {
      id:        Date.now(),
      name:      name.trim(),
      email:     email.trim().toLowerCase(),
      password,                         // kept in lp_registered_users only
      role:      role || "STUDENT",
      createdAt: new Date().toISOString(),
    };

    saveAllUsers([...users, newUser]);
    return createSession(newUser);
  },

  // ✅ LOGIN — checks email+password against stored accounts, throws if wrong
  login(email, password, role) {
    if (!email || !password) throw new Error("Please fill in all fields.");

    const users = getAllUsers();
    const user  = users.find(
      u => u.email.toLowerCase() === email.trim().toLowerCase()
        && u.password            === password
    );

    if (!user) throw new Error("Invalid email or password. Please try again.");

    // Warn if role doesn't match — prevents confusion
    if (role && user.role !== role) {
      throw new Error(
        `This account is registered as "${user.role}". Please select the correct role tab.`
      );
    }

    return createSession(user);
  },

  // LOGOUT — clears session but keeps registered users
  logout() {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(TOKEN_KEY);
  },

  isAuth: () => !!localStorage.getItem(TOKEN_KEY),
};

export default mockAuth;
