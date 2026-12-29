export const formatCurrency = (amount) => `BDT ${Number(amount || 0).toLocaleString("en-US")}`;

export function formatDate(value) {
  if (!value) return "-";
  // "2026-12-25" style strings are shown without timezone shifts.
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00`) : new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export function formatDateTime(value) {
  if (!value) return "-";
  const date = new Date(value);
  return date.toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export const cn = (...classes) => classes.filter(Boolean).join(" ");

export const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "U";

// A completed booking that is not paid yet is "Awaiting Payment".
export const isAwaitingPayment = (booking) => booking?.status === "Completed" && booking?.paymentStatus !== "Paid";

export const todayPlusDays = (days = 1) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

// Password rule used on the register form (same rule is a good habit on the server too).
export function validatePassword(password) {
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter.";
  if (!/[a-z]/.test(password)) return "Add at least one lowercase letter.";
  if (!/\d/.test(password)) return "Add at least one number.";
  return "";
}
