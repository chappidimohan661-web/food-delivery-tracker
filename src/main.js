import { CONFIG } from "@config";

import {
    fetchAllCharacters,
    createStressDataset,
    filterRecords,
    getSafeSearchValue
} from "@api";

import appIcon from "@assets/app-icon.svg";

import {
    loadFilters,
    saveFilters,
    loadSearchInput,
    saveSearchInput,
    loadPage,
    savePage,
    loadBookmarks,
    saveBookmarks
} from "./storage.js";


// =====================================================
// DOM ELEMENTS
// =====================================================

const searchInput = document.querySelector("#search-input");
const statusFilter = document.querySelector("#status-filter");

const totalOrders = document.querySelector("#total-orders");
const activeOrders = document.querySelector("#active-orders");
const deliveredOrders = document.querySelector("#delivered-orders");
const averageTime = document.querySelector("#average-time");

const recordCount = document.querySelector("#record-count");
const timing = document.querySelector("#timing");
const footerTiming = document.querySelector("#footer-timing");

const orderList = document.querySelector("#order-list");
const emptyMessage = document.querySelector("#empty-message");
const errorMessage = document.querySelector("#error-message");

const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const pageInfo = document.querySelector("#page-info");


// =====================================================
// FAVICON
// =====================================================

const favicon =
    document.querySelector('link[rel="icon"]') ||
    document.createElement("link");

favicon.rel = "icon";
favicon.href = appIcon;

if (!favicon.parentElement) {
    document.head.appendChild(favicon);
}


// =====================================================
// STATE
// =====================================================

let allRecords = [];

let filteredRecords = [];

let currentPage = loadPage();

let bookmarks = loadBookmarks();

const savedFilters = loadFilters();


// =====================================================
// SAFE HELPERS
// =====================================================

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


function clampPage(page, totalPages) {
    const safeTotalPages = Math.max(1, totalPages);
    const safePage = Number(page);

    if (!Number.isInteger(safePage)) {
        return 1;
    }

    return Math.min(
        Math.max(safePage, 1),
        safeTotalPages
    );
}


// =====================================================
// TOAST
// =====================================================

function showToast(message) {
    let container =
        document.querySelector(".toast-container");

    if (!container) {
        container = document.createElement("div");
        container.className = "toast-container";

        document.body.appendChild(container);
    }

    const toast = document.createElement("div");

    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;

    container.appendChild(toast);

    window.setTimeout(() => {
        toast.classList.add("toast-hide");

        window.setTimeout(() => {
            toast.remove();
        }, 300);
    }, CONFIG.TOAST_DURATION_MS);
}


// =====================================================
// LOADING STATE
// =====================================================

function showLoading() {
    orderList.innerHTML = `
        <div class="loading-container">
            <div
                class="loading-spinner"
                aria-hidden="true"
            ></div>

            <p class="loading-text">
                Loading ${CONFIG.RECORD_COUNT.toLocaleString()} records...
            </p>
        </div>
    `;

    emptyMessage.hidden = true;
    errorMessage.hidden = true;
}


// =====================================================
// ERROR STATE
// =====================================================

function showError() {
    orderList.innerHTML = "";

    errorMessage.textContent =
        "Unable to load delivery data. Please try again.";

    errorMessage.hidden = false;
    emptyMessage.hidden = true;
}


// =====================================================
// RECORD HELPERS
// =====================================================

function getOrderStatus(index) {
    return CONFIG.STATUSES[
        index % CONFIG.STATUSES.length
    ];
}


function getDeliveryTime(index) {
    return 15 + (index % 46);
}


function createOrderRecord(character, index) {
    const status = getOrderStatus(index);

    return {
        id: `FD-${String(index + 1).padStart(6, "0")}`,

        customer:
            character?.name ||
            `Customer ${index + 1}`,

        food:
            character?.species ||
            "Food Order",

        image:
            character?.image ||
            "",

        status,

        deliveryTime:
            getDeliveryTime(index),

        species:
            character?.species ||
            "Unknown"
    };
}


// =====================================================
// DATASET
// =====================================================

function buildDeliveryDataset(apiRecords) {
    const dataset = createStressDataset(
        apiRecords,
        CONFIG.RECORD_COUNT
    );

    return dataset.map((character, index) =>
        createOrderRecord(character, index)
    );
}


// =====================================================
// FILTERING
// =====================================================

function getFilteredRecords() {
    const searchValue =
        getSafeSearchValue(
            searchInput?.value || ""
        ).toLowerCase();

    const statusValue =
        statusFilter?.value ||
        CONFIG.DEFAULT_STATUS;

    return filterRecords(
        allRecords,
        searchValue,
        statusValue
    );
}


// =====================================================
// STATISTICS
// =====================================================

function updateStatistics(records) {
    const total = records.length;

    const active = records.filter(
        (record) =>
            record.status === "Preparing" ||
            record.status === "Out for Delivery"
    ).length;

    const delivered = records.filter(
        (record) =>
            record.status === "Delivered"
    ).length;

    const average =
        total > 0
            ? Math.round(
                records.reduce(
                    (sum, record) =>
                        sum + Number(record.deliveryTime || 0),
                    0
                ) / total
            )
            : 0;

    totalOrders.textContent =
        total.toLocaleString();

    activeOrders.textContent =
        active.toLocaleString();

    deliveredOrders.textContent =
        delivered.toLocaleString();

    averageTime.textContent =
        `${average} min`;
}


// =====================================================
// BOOKMARK
// =====================================================

function isBookmarked(id) {
    return bookmarks.has(String(id));
}


function toggleBookmark(id) {
    const key = String(id);

    if (bookmarks.has(key)) {
        bookmarks.delete(key);

        showToast("Bookmark removed");
    } else {
        bookmarks.add(key);

        showToast("Order bookmarked");
    }

    saveBookmarks(bookmarks);

    renderCurrentPage();
}


// =====================================================
// ORDER CARD
// =====================================================

function createOrderCard(record) {
    const bookmarked =
        isBookmarked(record.id);

    const statusClass =
        record.status
            .toLowerCase()
            .replace(/\s+/g, "-");

    return `
        <article class="order-card">

            <div class="order-image-wrapper">

                <img
                    class="order-image"
                    src="${escapeHtml(record.image)}"
                    alt="${escapeHtml(record.food)}"
                    loading="lazy"
                >

            </div>

            <div class="order-content">

                <div class="order-header">

                    <div>

                        <p class="order-id">
                            ${escapeHtml(record.id)}
                        </p>

                        <h3>
                            ${escapeHtml(record.customer)}
                        </h3>

                    </div>

                    <button
                        class="bookmark-button ${
                            bookmarked
                                ? "bookmarked"
                                : ""
                        }"
                        type="button"
                        data-bookmark-id="${escapeHtml(record.id)}"
                        aria-label="${
                            bookmarked
                                ? "Remove bookmark"
                                : "Bookmark order"
                        }"
                        aria-pressed="${bookmarked}"
                    >
                        ${bookmarked ? "★" : "☆"}
                    </button>

                </div>

                <p class="order-food">
                    ${escapeHtml(record.food)}
                </p>

                <div class="order-meta">

                    <span
                        class="status-badge status-${escapeHtml(
                            statusClass
                        )}"
                    >
                        ${escapeHtml(record.status)}
                    </span>

                    <span>
                        ${escapeHtml(
                            record.deliveryTime
                        )} min
                    </span>

                </div>

            </div>

        </article>
    `;
}


// =====================================================
// PAGINATION
// =====================================================

function getTotalPages() {
    return Math.max(
        1,
        Math.ceil(
            filteredRecords.length /
            CONFIG.PAGE_SIZE
        )
    );
}


function renderCurrentPage() {
    const totalPages = getTotalPages();

    currentPage = clampPage(
        currentPage,
        totalPages
    );

    savePage(currentPage);

    const start =
        (currentPage - 1) *
        CONFIG.PAGE_SIZE;

    const end =
        start +
        CONFIG.PAGE_SIZE;

    const pageRecords =
        filteredRecords.slice(start, end);

    orderList.innerHTML =
        pageRecords
            .map(createOrderCard)
            .join("");

    emptyMessage.hidden =
        filteredRecords.length !== 0;

    previousButton.disabled =
        currentPage <= 1;

    nextButton.disabled =
        currentPage >= totalPages;

    pageInfo.textContent =
        `Page ${currentPage} of ${totalPages}`;

    attachBookmarkEvents();
}


// =====================================================
// BOOKMARK EVENTS
// =====================================================

function attachBookmarkEvents() {
    const buttons =
        document.querySelectorAll(
            "[data-bookmark-id]"
        );

    buttons.forEach((button) => {
        button.addEventListener(
            "click",
            () => {
                toggleBookmark(
                    button.dataset.bookmarkId
                );
            }
        );
    });
}


// =====================================================
// FILTER UPDATE
// =====================================================

function applyFilters() {
    const start = performance.now();

    filteredRecords =
        getFilteredRecords();

    currentPage = 1;

    savePage(currentPage);

    saveFilters({
        status:
            statusFilter?.value ||
            CONFIG.DEFAULT_STATUS
    });

    renderCurrentPage();

    const duration =
        performance.now() - start;

    timing.textContent =
        `Filter/render: ${duration.toFixed(2)} ms`;
}


// =====================================================
// SEARCH INPUT
// =====================================================

searchInput?.addEventListener(
    "input",
    () => {
        const safeValue =
            getSafeSearchValue(
                searchInput.value
            );

        if (searchInput.value !== safeValue) {
            searchInput.value = safeValue;
        }

        saveSearchInput(safeValue);

        applyFilters();
    }
);


// =====================================================
// STATUS FILTER
// =====================================================

statusFilter?.addEventListener(
    "change",
    () => {
        saveFilters({
            status:
                statusFilter.value
        });

        applyFilters();
    }
);


// =====================================================
// PAGINATION EVENTS
// =====================================================

previousButton?.addEventListener(
    "click",
    () => {
        if (currentPage > 1) {
            currentPage -= 1;

            savePage(currentPage);

            renderCurrentPage();
        }
    }
);


nextButton?.addEventListener(
    "click",
    () => {
        const totalPages =
            getTotalPages();

        if (currentPage < totalPages) {
            currentPage += 1;

            savePage(currentPage);

            renderCurrentPage();
        }
    }
);


// =====================================================
// RESTORE PERSISTED STATE
// =====================================================

function restoreState() {
    const savedSearch =
        loadSearchInput();

    const savedStatus =
        savedFilters.status;

    if (searchInput) {
        searchInput.value =
            savedSearch;
    }

    if (statusFilter) {
        const validStatus =
            CONFIG.STATUSES.includes(
                savedStatus
            ) ||
            savedStatus ===
                CONFIG.DEFAULT_STATUS;

        statusFilter.value =
            validStatus
                ? savedStatus
                : CONFIG.DEFAULT_STATUS;
    }
}


// =====================================================
// LOAD DATA
// =====================================================

async function loadData() {
    const startTime =
        performance.now();

    showLoading();

    try {
        const apiRecords =
            await fetchAllCharacters();

        allRecords =
            buildDeliveryDataset(
                apiRecords
            );

        filteredRecords =
            getFilteredRecords();

        currentPage =
            clampPage(
                currentPage,
                getTotalPages()
            );

        updateStatistics(
            allRecords
        );

        recordCount.textContent =
            `${allRecords.length.toLocaleString()} records`;

        const totalTime =
            performance.now() -
            startTime;

        timing.textContent =
            `Loaded ${
                allRecords.length.toLocaleString()
            } records in ${
                totalTime.toFixed(2)
            } ms`;

        footerTiming.textContent =
            `${allRecords.length.toLocaleString()} records • ${
                totalTime.toFixed(2)
            } ms`;

        renderCurrentPage();

        showToast(
            "Delivery data loaded successfully"
        );
    } catch (error) {
        console.error(
            "Failed to load delivery data:",
            error
        );

        showError();
    }
}


// =====================================================
// INITIALIZE
// =====================================================

restoreState();

loadData();