import { describe, expect, test } from "vitest";

const RECORD_COUNT = 25000;

function generateRecords(count) {
    const statuses = [
        "Preparing",
        "Out for Delivery",
        "Delivered",
        "Cancelled"
    ];

    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        customer: `Customer ${index + 1}`,
        food: `Food ${index + 1}`,
        status: statuses[index % statuses.length],
        amount: 120 + ((index * 37) % 680),
        deliveryTime: 20 + ((index * 7) % 41)
    }));
}

describe("Food Delivery Tracker", () => {

    test("should handle 25,000 records", () => {
        const records = generateRecords(RECORD_COUNT);

        expect(records).toHaveLength(25000);
    });

    test("every record should have required fields", () => {
        const records = generateRecords(100);

        records.forEach((record) => {
            expect(record).toHaveProperty("id");
            expect(record).toHaveProperty("customer");
            expect(record).toHaveProperty("food");
            expect(record).toHaveProperty("status");
            expect(record).toHaveProperty("amount");
            expect(record).toHaveProperty("deliveryTime");
        });
    });

    test("record IDs should be unique", () => {
        const records = generateRecords(1000);

        const ids = records.map((record) => record.id);
        const uniqueIds = new Set(ids);

        expect(uniqueIds.size).toBe(records.length);
    });

    test("amount should be positive", () => {
        const records = generateRecords(100);

        records.forEach((record) => {
            expect(record.amount).toBeGreaterThan(0);
        });
    });

    test("delivery time should be within expected range", () => {
        const records = generateRecords(100);

        records.forEach((record) => {
            expect(record.deliveryTime).toBeGreaterThanOrEqual(20);
            expect(record.deliveryTime).toBeLessThanOrEqual(60);
        });
    });

    test("status should be valid", () => {
        const validStatuses = [
            "Preparing",
            "Out for Delivery",
            "Delivered",
            "Cancelled"
        ];

        const records = generateRecords(100);

        records.forEach((record) => {
            expect(validStatuses).toContain(record.status);
        });
    });

    test("empty dataset should be supported", () => {
        const records = generateRecords(0);

        expect(records).toEqual([]);
    });

    test("large dataset generation should complete", () => {
        const start = performance.now();

        const records = generateRecords(25000);

        const end = performance.now();

        expect(records).toHaveLength(25000);
        expect(end).toBeGreaterThanOrEqual(start);
    });
});