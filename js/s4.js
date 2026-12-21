import { ALLOW_BREAK_BUSINESS_RULE, USE_ENGLISH } from "./config.js";
export function applyPromo(order, promo, history) {
    const promoUsed = history.some((h) => h.orderId === order.id && h.code === promo.code);
    let errMessage;
    if (!promo.active)
        errMessage = USE_ENGLISH ? "Promo is not active" : "Promo tidak aktif";
    // there's no rule for this validation but promo can be exploited if history wasn't checked
    else if (promoUsed && ALLOW_BREAK_BUSINESS_RULE)
        errMessage = USE_ENGLISH ? "Promo already redeemed" : "Promo sudah digunakan";
    if (errMessage) {
        return {
            success: false,
            message: errMessage,
            order,
            history,
        };
    }
    return {
        success: true,
        message: USE_ENGLISH ? "Promo redeemed" : "Promo berhasil digunakan",
        // Saya menggunakan spread karena tidak suka property value di args diubah
        order: { ...order, total: Math.max(order.total - promo.discount, 0) },
        history: [...history, { ...promo, orderId: order.id }],
    };
}
const order = { id: 101, total: 150_000 };
const promo = { code: "MAHASISWA10", active: false, discount: 10_000 };
const history = [];
if (import.meta.main) {
    console.log(applyPromo(order, promo, history));
}
