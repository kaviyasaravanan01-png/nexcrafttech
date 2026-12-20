/** Portal-wide constants. Keep in sync with the 6-month default in the SQL migration. */
export const ACCESS_MONTHS = 6;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nexcrafttech.com";

export const ROLE_HOME = {
  student: "/portal/student",
  trainer: "/portal/trainer",
  admin: "/portal/admin",
};

/** Only these hosts are accepted for live-class links. */
export const MEETING_HOSTS = ["meet.google.com", "zoom.us"];

export function isAllowedMeetingUrl(value) {
  try {
    const u = new URL(value);
    if (u.protocol !== "https:") return false;
    return MEETING_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const dateTimeFmt = new Intl.DateTimeFormat("en-IN", {
  weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata",
});
export const formatDate = (v) => dateFmt.format(new Date(v));
export const formatDateTime = (v) => `${dateTimeFmt.format(new Date(v))} IST`;
export const daysLeft = (v, now = new Date()) => Math.ceil((new Date(v).getTime() - now.getTime()) / 86400000);
