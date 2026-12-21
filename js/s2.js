export function calculateTotal(participants) {
    let total = 0;
    for (const participant of participants) {
        total += participant.fee * participant.quantity;
    }
    return total;
}
const participants = [
    { fee: 50000, quantity: 2 },
    { fee: 75000, quantity: 1 },
    { fee: 25000, quantity: 3 },
];
if (import.meta.main) {
    console.log(calculateTotal(participants));
    console.log(calculateTotal([]));
}
