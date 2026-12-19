const envRecordCount = Number(import.meta.env.VITE_RECORD_COUNT);
const envApiTimeout = Number(import.meta.env.VITE_API_TIMEOUT);

export const CONFIG = {
    RECORD_COUNT:
        Number.isFinite(envRecordCount) && envRecordCount > 0
            ? envRecordCount
            : 40000,

    PAGE_SIZE: 20,

    MAX_SEARCH_LENGTH: 50,

    API_BASE_URL:
        "https://rickandmortyapi.com/api/character",

    API_TIMEOUT_MS:
        Number.isFinite(envApiTimeout) && envApiTimeout > 0
            ? envApiTimeout
            : 10000,

    TOAST_DURATION_MS: 3000,

    APP_ENV:
        import.meta.env.VITE_APP_ENV || "development",

    STATUSES: [
        "Preparing",
        "Out for Delivery",
        "Delivered",
        "Cancelled"
    ],

    DEFAULT_STATUS: "All",

    STORAGE_KEYS: {
        FILTERS: "food_tracker_filters_v1",
        BOOKMARKS: "food_tracker_bookmarks_v1",
        SEARCH_INPUT: "food_tracker_search_v1",
        PAGE: "food_tracker_page_v1"
    },

    TIMING_LABEL: "40,000 records"
};