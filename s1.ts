function canRegister(quota: number, registered: number, amount: number) {
  if (amount <= 0) throw new Error("Participant is required");

  const available = quota - registered;
  if (available >= amount) return true;
  return false;
}

console.log(canRegister(50, 48, 3));
console.log(canRegister(50, 48, 2));
console.log(canRegister(50, 20, 0));
