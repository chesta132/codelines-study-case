import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canRegister } from "./s1.js";
import { calculateTotal } from "./s2.js";
import { calculateDiscount } from "./s3.js";
import { applyPromo } from "./s4.js";
import { isRegistrationOpen } from "./s5.js";
describe("A. Registration Quota Validation", () => {
    it("skenario dari soal", () => {
        assert.equal(canRegister(50, 48, 3), false);
        assert.equal(canRegister(50, 48, 2), true);
        assert.equal(canRegister(50, 20, 0), false);
    });
    it("kuota sudah penuh", () => assert.equal(canRegister(50, 50, 1), false));
    it("sisa kuota pas 1", () => assert.equal(canRegister(50, 49, 1), true));
    it("amount pas sama kuota", () => assert.equal(canRegister(50, 0, 50), true));
    it("amount lebih 1 dari kuota", () => assert.equal(canRegister(50, 0, 51), false));
    it("registered sudah melebihi kuota", () => assert.equal(canRegister(50, 60, 1), false));
    it("amount negatif", () => assert.equal(canRegister(50, 20, -1), false));
    it("kuota negatif", () => assert.equal(canRegister(-1, 0, 1), false));
    it("registered negatif", () => assert.equal(canRegister(50, -1, 1), false));
});
describe("B. Registration Fee Calculation", () => {
    it("skenario dari soal", () => {
        const participants = [
            { fee: 50000, quantity: 2 },
            { fee: 75000, quantity: 1 },
            { fee: 25000, quantity: 3 },
        ];
        assert.equal(calculateTotal(participants), 250000);
        assert.equal(calculateTotal([]), 0);
    });
    it("1 peserta", () => assert.equal(calculateTotal([{ fee: 50000, quantity: 1 }]), 50000));
    it("data terakhir quantity 0 tidak menghapus data sebelumnya", () => {
        const participants = [
            { fee: 50000, quantity: 2 },
            { fee: 75000, quantity: 0 },
        ];
        assert.equal(calculateTotal(participants), 100000);
    });
    it("fee 0", () => {
        const participants = [
            { fee: 0, quantity: 5 },
            { fee: 10000, quantity: 2 },
        ];
        assert.equal(calculateTotal(participants), 20000);
    });
});
describe("C. Student Discount Eligibility", () => {
    it("skenario dari soal", () => {
        assert.equal(calculateDiscount(100000, true), 10000);
        assert.equal(calculateDiscount(150000, false), 0);
        assert.equal(calculateDiscount(80000, true), 0);
    });
    it("1 di bawah minimum", () => assert.equal(calculateDiscount(99999, true), 0));
    it("pas minimum tapi bukan mahasiswa", () => assert.equal(calculateDiscount(100000, false), 0));
    it("total 0", () => assert.equal(calculateDiscount(0, true), 0));
    it("mahasiswa di atas minimum", () => assert.equal(calculateDiscount(200000, true), 20000));
});
describe("D. Promo Usage History", () => {
    const activePromo = Object.freeze({ code: "MAHASISWA10", active: true, discount: 10_000 });
    const inactivePromo = Object.freeze({ ...activePromo, active: false });
    it("promo tidak aktif: tidak mengubah total dan history", () => {
        const order = Object.freeze({ id: 101, total: 150_000 });
        const history = Object.freeze([]);
        assert.deepEqual(applyPromo(order, inactivePromo, history), {
            success: false,
            message: "Promo tidak aktif",
            order: { id: 101, total: 150_000 },
            history: [],
        });
    });
    it("promo aktif: total berkurang dan history tercatat (orderId + code)", () => {
        const order = Object.freeze({ id: 102, total: 150_000 });
        const result = applyPromo(order, activePromo, Object.freeze([]));
        assert.equal(result.success, true);
        assert.equal(result.message, "Promo berhasil digunakan");
        assert.equal(result.order.total, 140_000);
        assert.equal(result.history.length, 1);
        assert.equal(result.history[0].orderId, 102);
        assert.equal(result.history[0].code, "MAHASISWA10");
    });
    it("diskon lebih besar dari total: total tidak negatif", () => {
        const result = applyPromo({ id: 103, total: 5_000 }, activePromo, []);
        assert.equal(result.order.total, 0);
    });
    it("argumen tidak dimutasi (objek di-freeze, mutasi akan throw)", () => {
        const order = Object.freeze({ id: 104, total: 150_000 });
        const history = Object.freeze([]);
        assert.doesNotThrow(() => applyPromo(order, activePromo, history));
        assert.equal(order.total, 150_000);
        assert.equal(history.length, 0);
    });
});
describe("E. Registration Deadline Validation", () => {
    const deadline = new Date("2026-12-24T23:59:59");
    it("skenario dari soal", () => {
        assert.equal(isRegistrationOpen(new Date("2026-12-24T20:00:00"), deadline), true);
        assert.equal(isRegistrationOpen(new Date("2026-12-24T23:59:59"), deadline), true);
    });
    it("1 detik sebelum deadline", () => assert.equal(isRegistrationOpen(new Date("2026-12-24T23:59:58"), deadline), true));
    it("1 ms setelah deadline", () => assert.equal(isRegistrationOpen(new Date("2026-12-24T23:59:59.001"), deadline), false));
    it("1 detik setelah deadline", () => assert.equal(isRegistrationOpen(new Date("2026-12-25T00:00:00"), deadline), false));
});
