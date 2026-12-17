import { CONFIG } from "../config.js";

// =====================================================
// SAFE INPUT
// =====================================================

export function getSafeSearchValue(value) {
    return String(value ?? "")
        .trim()
        .slice(0, CONFIG.MAX_SEARCH_LENGTH);
}


// =====================================================
// API REQUEST
// =====================================================

async function fetchWithTimeout(
    url,
    fetchImpl = fetch
) {
    const controller =
        new AbortController();

    const timeoutId =
        setTimeout(() => {
            controller.abort();
        }, CONFIG.API_TIMEOUT_MS);

    try {
        const response =
            await fetchImpl(url, {
                signal: controller.signal
            });

        if (!response.ok) {
            throw new Error(
                `API request failed with status ${response.status}`
            );
        }

        return await response.json();

    } finally {
        clearTimeout(timeoutId);
    }
}


// =====================================================
// FETCH ALL RICK AND MORTY CHARACTERS
// =====================================================

export async function fetchAllCharacters(
    fetchImpl = fetch
) {
    const firstPage =
        await fetchWithTimeout(
            CONFIG.API_BASE_URL,
            fetchImpl
        );

    const characters =
        Array.isArray(firstPage.results)
            ? [...firstPage.results]
            : [];

    const totalPages =
        firstPage.info?.pages ?? 1;

    if (totalPages > 1) {

        const pageNumbers =
            Array.from(
                {
                    length:
                        totalPages - 1
                },
                (_, index) =>
                    index + 2
            );

        const pages =
            await Promise.all(
                pageNumbers.map(
                    (page) =>
                        fetchWithTimeout(
                            `${CONFIG.API_BASE_URL}?page=${page}`,
                            fetchImpl
                        )
                )
            );

        for (const page of pages) {

            if (
                Array.isArray(
                    page.results
                )
            ) {
                characters.push(
                    ...page.results
                );
            }
        }
    }

    return characters;
}


// =====================================================
// NORMALIZE API CHARACTER
// =====================================================

export function normalizeCharacter(
    character,
    index = 0
) {
    if (
        !character ||
        typeof character !== "object"
    ) {
        throw new Error(
            "Invalid character data."
        );
    }

    const statusMap = {
        Alive: "Out for Delivery",
        Dead: "Delivered",
        unknown: "Preparing"
    };

    const deliveryStatus =
        statusMap[
            character.status
        ] ?? "Preparing";

    return {
        id:
            Number(character.id) ||
            index + 1,

        customer:
            String(
                character.name ??
                "Unknown Customer"
            ),

        food:
            `Order from ${
                character.name ??
                "Unknown Customer"
            }`,

        status:
            deliveryStatus,

        species:
            String(
                character.species ??
                "Unknown"
            ),

        image:
            String(
                character.image ?? ""
            ),

        amount:
            Number(
                (
                    150 +
                    ((index * 37) % 850)
                ).toFixed(2)
            ),

        deliveryTime:
            20 + (index % 41)
    };
}


// =====================================================
// CREATE 30,000 RECORD DATASET
// =====================================================

export function createStressDataset(
    characters,
    count = CONFIG.RECORD_COUNT
) {
    if (!Array.isArray(characters)) {
        throw new Error(
            "Invalid character dataset."
        );
    }

    if (
        !Number.isInteger(count) ||
        count < 0
    ) {
        throw new Error(
            "Invalid record count."
        );
    }

    if (
        characters.length === 0 &&
        count > 0
    ) {
        throw new Error(
            "Cannot create records from empty API data."
        );
    }

    const records = [];

    for (
        let index = 0;
        index < count;
        index++
    ) {
        const source =
            characters[
                index % characters.length
            ];

        const record =
            normalizeCharacter(
                source,
                index
            );

        records.push({
            ...record,

            id:
                index + 1,

            customer:
                `${record.customer} #${
                    index + 1
                }`
        });
    }

    return records;
}


// =====================================================
// FILTER RECORDS
// =====================================================

export function filterRecords(
    records,
    searchValue,
    statusValue
) {
    if (!Array.isArray(records)) {
        return [];
    }

    const search =
        getSafeSearchValue(
            searchValue
        ).toLowerCase();

    return records.filter(
        (record) => {

            const matchesSearch =
                search === "" ||
                record.customer
                    .toLowerCase()
                    .includes(search) ||
                record.food
                    .toLowerCase()
                    .includes(search) ||
                record.species
                    .toLowerCase()
                    .includes(search) ||
                String(record.id)
                    .includes(search);

            const matchesStatus =
                statusValue ===
                    CONFIG.DEFAULT_STATUS ||
                record.status ===
                    statusValue;

            return (
                matchesSearch &&
                matchesStatus
            );
        }
    );
}