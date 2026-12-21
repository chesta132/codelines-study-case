import { ALLOW_THROW, USE_ENGLISH } from "./config.ts";

export function canRegister(quota: number, registered: number, amount: number) {
  if (quota < 0 || registered < 0) {
    if (ALLOW_THROW) {
      throw new Error(
        USE_ENGLISH ? "Quota and registered participant can not be negative" : "Kuota dan peserta terdaftar tidak boleh negatif",
      );
    }
    return false;
  }
  if (amount <= 0) {
    if (ALLOW_THROW) throw new Error(USE_ENGLISH ? "Participant is required" : "Peserta tidak boleh kosong");
    return false;
  }

  const available = quota - registered;
  if (available >= amount) return true;
  return false;
}

if (import.meta.main) {
  console.log(canRegister(50, 48, 3));
  console.log(canRegister(50, 48, 2));
  console.log(canRegister(50, 20, 0));
}
