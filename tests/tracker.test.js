import {
    describe,
    expect,
    test,
    vi,
    afterEach
} from "vitest";

import {
    fetchAllCharacters,
    normalizeCharacter,
    createStressDataset,
    filterRecords,
    getSafeSearchValue
} from "../src/api.js";


// =====================================================
// TEST DATA
// =====================================================

const sampleCharacter = {
    id: 1,
    name: "Rick Sanchez",
    status: "Alive",
    species: "Human",
    image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg"
};


// =====================================================
// TESTS
// =====================================================

describe(
    "Food Delivery Tracker - Day 18 Task 1",
    () => {

        afterEach(() => {
            vi.restoreAllMocks();
        });


        test(
            "normalizes API character correctly",
            () => {

                const record =
                    normalizeCharacter(
                        sampleCharacter,
                        0
                    );

                expect(record.id).toBe(1);

                expect(
                    record.customer
                ).toBe("Rick Sanchez");

                expect(
                    record.food
                ).toBe(
                    "Order from Rick Sanchez"
                );

                expect(
                    record.status
                ).toBe(
                    "Out for Delivery"
                );

                expect(
                    record.species
                ).toBe("Human");

                expect(
                    record.image
                ).toContain(
                    "rickandmortyapi.com"
                );
            }
        );


        test(
            "creates exactly 30,000 records",
            () => {

                const records =
                    createStressDataset(
                        [sampleCharacter],
                        30000
                    );

                expect(
                    records
                ).toHaveLength(30000);
            }
        );


        test(
            "generated record IDs are unique",
            () => {

                const records =
                    createStressDataset(
                        [sampleCharacter],
                        30000
                    );

                const ids =
                    records.map(
                        (record) => record.id
                    );

                const uniqueIds =
                    new Set(ids);

                expect(
                    uniqueIds.size
                ).toBe(30000);
            }
        );


        test(
            "generated records contain required fields",
            () => {

                const records =
                    createStressDataset(
                        [sampleCharacter],
                        100
                    );

                for (const record of records) {

                    expect(
                        record
                    ).toHaveProperty("id");

                    expect(
                        record
                    ).toHaveProperty("customer");

                    expect(
                        record
                    ).toHaveProperty("food");

                    expect(
                        record
                    ).toHaveProperty("status");

                    expect(
                        record
                    ).toHaveProperty("species");

                    expect(
                        record
                    ).toHaveProperty("image");

                    expect(
                        record
                    ).toHaveProperty("amount");

                    expect(
                        record
                    ).toHaveProperty(
                        "deliveryTime"
                    );
                }
            }
        );


        test(
            "fetches multiple API pages",
            async () => {

                const mockFetch =
                    vi.fn()
                        .mockResolvedValueOnce({
                            ok: true,

                            json: async () => ({
                                info: {
                                    pages: 2
                                },

                                results: [
                                    sampleCharacter
                                ]
                            })
                        })
                        .mockResolvedValueOnce({
                            ok: true,

                            json: async () => ({
                                info: {
                                    pages: 2
                                },

                                results: [
                                    {
                                        ...sampleCharacter,
                                        id: 2,
                                        name: "Morty Smith"
                                    }
                                ]
                            })
                        });

                const characters =
                    await fetchAllCharacters(
                        mockFetch
                    );

                expect(
                    mockFetch
                ).toHaveBeenCalledTimes(2);

                expect(
                    characters
                ).toHaveLength(2);
            }
        );


        test(
            "API error is handled",
            async () => {

                const mockFetch =
                    vi.fn()
                        .mockResolvedValue({
                            ok: false,
                            status: 500
                        });

                await expect(
                    fetchAllCharacters(
                        mockFetch
                    )
                ).rejects.toThrow(
                    "API request failed"
                );
            }
        );


        test(
            "search filter works",
            () => {

                const records =
                    createStressDataset(
                        [
                            sampleCharacter,
                            {
                                ...sampleCharacter,
                                id: 2,
                                name: "Morty Smith"
                            }
                        ],
                        100
                    );

                const result =
                    filterRecords(
                        records,
                        "Rick",
                        "All"
                    );

                expect(
                    result.length
                ).toBeGreaterThan(0);

                expect(
                    result.every(
                        (record) =>
                            record.customer
                                .toLowerCase()
                                .includes("rick")
                    )
                ).toBe(true);
            }
        );


        test(
            "status filter works",
            () => {

                const records =
                    createStressDataset(
                        [sampleCharacter],
                        100
                    );

                const result =
                    filterRecords(
                        records,
                        "",
                        "Out for Delivery"
                    );

                expect(
                    result.length
                ).toBe(100);

                expect(
                    result.every(
                        (record) =>
                            record.status ===
                            "Out for Delivery"
                    )
                ).toBe(true);
            }
        );


        test(
            "empty search returns all records",
            () => {

                const records =
                    createStressDataset(
                        [sampleCharacter],
                        100
                    );

                const result =
                    filterRecords(
                        records,
                        "",
                        "All"
                    );

                expect(
                    result
                ).toHaveLength(100);
            }
        );


        test(
            "unknown search returns empty result",
            () => {

                const records =
                    createStressDataset(
                        [sampleCharacter],
                        100
                    );

                const result =
                    filterRecords(
                        records,
                        "XYZ-NOT-FOUND",
                        "All"
                    );

                expect(
                    result
                ).toHaveLength(0);
            }
        );


        test(
            "search input is limited to 50 characters",
            () => {

                const longSearch =
                    "a".repeat(200);

                const result =
                    getSafeSearchValue(
                        longSearch
                    );

                expect(
                    result.length
                ).toBe(50);
            }
        );


        test(
            "empty dataset is handled safely",
            () => {

                const result =
                    filterRecords(
                        [],
                        "",
                        "All"
                    );

                expect(
                    result
                ).toEqual([]);
            }
        );


        test(
            "30,000 record filtering stays within threshold",
            () => {

                const records =
                    createStressDataset(
                        [sampleCharacter],
                        30000
                    );

                const start =
                    performance.now();

                filterRecords(
                    records,
                    "Rick",
                    "Out for Delivery"
                );

                const duration =
                    performance.now() - start;

                expect(
                    duration
                ).toBeLessThan(1000);
            }
        );

    }
);