export function isRegistrationOpen(now: Date, deadline: Date) {
  return now <= deadline;
}

const deadline = new Date("2026-12-24T23:59:59");

if (import.meta.main) {
  console.log(isRegistrationOpen(new Date("2026-12-24T20:00:00"), deadline));
  console.log(isRegistrationOpen(new Date("2026-12-24T23:59:59"), deadline));
}
