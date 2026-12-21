const DISCOUNT_MINIMUM = 100_000;
const DISCOUNT_GET = 10 / 100;

export function calculateDiscount(total: number, isStudent: boolean) {
  let discount = 0;
  if (total >= DISCOUNT_MINIMUM && isStudent) {
    discount = total * DISCOUNT_GET;
  }
  return discount;
}

if (import.meta.main) {
  console.log(calculateDiscount(100000, true));
  console.log(calculateDiscount(150000, false));
  console.log(calculateDiscount(80000, true));
}
