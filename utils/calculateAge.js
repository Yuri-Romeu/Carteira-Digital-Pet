// utils/calculateAge.js
export default function calculateAge(dateString) {
  if (!dateString) return "—";
  const today = new Date();
  const birth = new Date(dateString);
  let years = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) years--;
  if (years <= 0) {
    const months = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
    return `${months} mês${months !== 1 ? "es" : ""}`;
  }
  return `${years} ano${years !== 1 ? "s" : ""}`;
}