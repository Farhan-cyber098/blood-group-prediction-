export function useAdminAuth() {
  const token = localStorage.getItem("deepblood_admin_token");
  const admin = JSON.parse(localStorage.getItem("deepblood_admin_user") || "null");

  function saveSession(data) {
    localStorage.setItem("deepblood_admin_token", data.token);
    localStorage.setItem("deepblood_admin_user", JSON.stringify(data.admin));
  }

  function clearSession() {
    localStorage.removeItem("deepblood_admin_token");
    localStorage.removeItem("deepblood_admin_user");
  }

  return {
    token,
    admin,
    isAuthenticated: Boolean(token),
    saveSession,
    clearSession,
  };
}
