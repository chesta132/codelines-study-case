type Participant = {
  fee: number;
  quantity: number;
};

export function calculateTotal(participants: Participant[]) {
  let total = 0;
  for (const participant of participants) {
    total += participant.fee * participant.quantity;
  }
  return total;
}

const participants: Participant[] = [
  { fee: 50000, quantity: 2 },
  { fee: 75000, quantity: 1 },
  { fee: 25000, quantity: 3 },
];

if (import.meta.main) {
  console.log(calculateTotal(participants));
  console.log(calculateTotal([]));
}
