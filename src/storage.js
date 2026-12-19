import { CONFIG } from "@config";

// =====================================================
// SAFE STORAGE HELPERS
// =====================================================

function readStorage(storage, key, fallback) {
    try {
        const value = storage.getItem(key);

        if (!value) {
            return fallback;
        }

        return JSON.parse(value);
    } catch {
        return fallback;
    }
}


function writeStorage(storage, key, value) {
    try {
        storage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
}


function removeStorage(storage, key) {
    try {
        storage.removeItem(key);
    } catch {
        // Ignore storage errors safely
    }
}


// =====================================================
// FILTER PERSISTENCE
// =====================================================

export function loadFilters() {
    const saved = readStorage(
        localStorage,
        CONFIG.STORAGE_KEYS.FILTERS,
        {}
    );

    return {
        status:
            typeof saved.status === "string"
                ? saved.status
                : CONFIG.DEFAULT_STATUS
    };
}


export function saveFilters(filters) {
    return writeStorage(
        localStorage,
        CONFIG.STORAGE_KEYS.FILTERS,
        {
            status:
                typeof filters?.status === "string"
                    ? filters.status
                    : CONFIG.DEFAULT_STATUS
        }
    );
}


// =====================================================
// SEARCH INPUT PERSISTENCE
// =====================================================

export function loadSearchInput() {
    const saved = readStorage(
        sessionStorage,
        CONFIG.STORAGE_KEYS.SEARCH_INPUT,
        ""
    );

    return typeof saved === "string"
        ? saved.slice(0, CONFIG.MAX_SEARCH_LENGTH)
        : "";
}


export function saveSearchInput(value) {
    return writeStorage(
        sessionStorage,
        CONFIG.STORAGE_KEYS.SEARCH_INPUT,
        String(value ?? "")
            .trim()
            .slice(0, CONFIG.MAX_SEARCH_LENGTH)
    );
}


// =====================================================
// PAGE PERSISTENCE
// =====================================================

export function loadPage() {
    const saved = readStorage(
        sessionStorage,
        CONFIG.STORAGE_KEYS.PAGE,
        1
    );

    const page = Number(saved);

    return Number.isInteger(page) && page > 0
        ? page
        : 1;
}


export function savePage(page) {
    const safePage = Number(page);

    return writeStorage(
        sessionStorage,
        CONFIG.STORAGE_KEYS.PAGE,
        Number.isInteger(safePage) && safePage > 0
            ? safePage
            : 1
    );
}


// =====================================================
// BOOKMARK PERSISTENCE
// =====================================================

export function loadBookmarks() {
    const saved = readStorage(
        localStorage,
        CONFIG.STORAGE_KEYS.BOOKMARKS,
        []
    );

    if (!Array.isArray(saved)) {
        return new Set();
    }

    return new Set(
        saved
            .map((value) => String(value))
            .filter(Boolean)
    );
}


export function saveBookmarks(bookmarks) {
    const values =
        bookmarks instanceof Set
            ? [...bookmarks]
            : Array.isArray(bookmarks)
                ? bookmarks
                : [];

    return writeStorage(
        localStorage,
        CONFIG.STORAGE_KEYS.BOOKMARKS,
        [...new Set(values.map((value) => String(value)))]
    );
}


// =====================================================
// CLEAR PERSISTED STATE
// =====================================================

export function clearPersistedState() {
    removeStorage(
        localStorage,
        CONFIG.STORAGE_KEYS.FILTERS
    );

    removeStorage(
        localStorage,
        CONFIG.STORAGE_KEYS.BOOKMARKS
    );

    removeStorage(
        sessionStorage,
        CONFIG.STORAGE_KEYS.SEARCH_INPUT
    );

    removeStorage(
        sessionStorage,
        CONFIG.STORAGE_KEYS.PAGE
    );
}