import { describe, expect, test } from "vitest";

const CONFIG = {
    RECORD_COUNT: 25000,
    PAGE_SIZE: 20,
    MAX_SEARCH_LENGTH: 50,
    STATUSES: [
        "Preparing",
        "Out for Delivery",
        "Delivered",
        "Cancelled"
    ]
};

function generateRecords(count) {
    const foods = [
        "Chicken Biryani",
        "Veg Biryani",
        "Pizza",
        "Burger",
        "Fried Rice",
        "Noodles",
        "Dosa",
        "Meals"
    ];

    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        customer: `Customer ${index + 1}`,
        food: foods[(index + 1) % foods.length],
        status: CONFIG.STATUSES[(index + 1) % CONFIG.STATUSES.length],
        amount: Number(
            (150 + (((index + 1) * 37) % 850)).toFixed(2)
        ),
        deliveryTime: 20 + ((index + 1) % 41)
    }));
}

function filterRecords(records, searchValue, statusValue) {
    const search = String(searchValue ?? "")
        .trim()
        .slice(0, CONFIG.MAX_SEARCH_LENGTH)
        .toLowerCase();

    return records.filter((record) => {
        const matchesSearch =
            search === "" ||
            record.customer.toLowerCase().includes(search) ||
            record.food.toLowerCase().includes(search) ||
            String(record.id).includes(search);

        const matchesStatus =
            statusValue === "All" ||
            record.status === statusValue;

        return matchesSearch && matchesStatus;
    });
}

describe("Food Delivery Tracker - Day 17 Task 2", () => {

    test("generates exactly 25,000 records", () => {
        const records = generateRecords(CONFIG.RECORD_COUNT);

        expect(records).toHaveLength(25000);
    });

    test("every record contains required fields", () => {
        const records = generateRecords(100);

        for (const record of records) {
            expect(record).toHaveProperty("id");
            expect(record).toHaveProperty("customer");
            expect(record).toHaveProperty("food");
            expect(record).toHaveProperty("status");
            expect(record).toHaveProperty("amount");
            expect(record).toHaveProperty("deliveryTime");
        }
    });

    test("record IDs are unique", () => {
        const records = generateRecords(25000);

        const ids = records.map((record) => record.id);
        const uniqueIds = new Set(ids);

        expect(uniqueIds.size).toBe(25000);
    });

    test("amount is always positive", () => {
        const records = generateRecords(1000);

        expect(
            records.every((record) => record.amount > 0)
        ).toBe(true);
    });

    test("delivery time stays between 20 and 60 minutes", () => {
        const records = generateRecords(1000);

        expect(
            records.every(
                (record) =>
                    record.deliveryTime >= 20 &&
                    record.deliveryTime <= 60
            )
        ).toBe(true);
    });

    test("every status is valid", () => {
        const records = generateRecords(1000);

        expect(
            records.every((record) =>
                CONFIG.STATUSES.includes(record.status)
            )
        ).toBe(true);
    });

    test("search filter works in real time", () => {
        const records = generateRecords(100);

        const result = filterRecords(
            records,
            "Pizza",
            "All"
        );

        expect(result.length).toBeGreaterThan(0);

        expect(
            result.every((record) =>
                record.food.toLowerCase().includes("pizza")
            )
        ).toBe(true);
    });

    test("status filter works correctly", () => {
        const records = generateRecords(100);

        const result = filterRecords(
            records,
            "",
            "Delivered"
        );

        expect(result.length).toBeGreaterThan(0);

        expect(
            result.every(
                (record) => record.status === "Delivered"
            )
        ).toBe(true);
    });

    test("search and status filters work together", () => {
        const records = generateRecords(25000);

        const result = filterRecords(
            records,
            "Pizza",
            "Delivered"
        );

        expect(
            result.every(
                (record) =>
                    record.food.toLowerCase().includes("pizza") &&
                    record.status === "Delivered"
            )
        ).toBe(true);
    });

    test("empty search returns all records", () => {
        const records = generateRecords(100);

        const result = filterRecords(
            records,
            "",
            "All"
        );

        expect(result).toHaveLength(100);
    });

    test("unknown search returns empty result", () => {
        const records = generateRecords(100);

        const result = filterRecords(
            records,
            "XYZ-NOT-FOUND",
            "All"
        );

        expect(result).toHaveLength(0);
    });

    test("very long search input is limited to 50 characters", () => {
        const records = generateRecords(100);

        const longSearch = "a".repeat(200);

        const result = filterRecords(
            records,
            longSearch,
            "All"
        );

        expect(result).toHaveLength(0);
    });

    test("25,000-record filtering completes within performance threshold", () => {
        const records = generateRecords(25000);

        const start = performance.now();

        filterRecords(
            records,
            "Pizza",
            "Delivered"
        );

        const duration = performance.now() - start;

        expect(duration).toBeLessThan(1000);
    });

    test("empty dataset is handled safely", () => {
        const result = filterRecords(
            [],
            "",
            "All"
        );

        expect(result).toEqual([]);
    });

});