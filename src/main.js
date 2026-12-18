import { CONFIG } from "@config";

import {
    fetchAllCharacters,
    createStressDataset,
    filterRecords,
    getSafeSearchValue
} from "@api";

import appIcon from "@assets/app-icon.svg";


// =====================================================
// ASSET PROCESSING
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

const state = {
    records: [],
    filteredRecords: [],
    currentPage: 1,
    search: "",
    status: CONFIG.DEFAULT_STATUS,
    toastTimer: null
};


// =====================================================
// DOM ELEMENTS
// =====================================================

const elements = {
    searchInput: document.querySelector("#search-input"),
    statusFilter: document.querySelector("#status-filter"),
    orderList: document.querySelector("#order-list"),

    totalOrders: document.querySelector("#total-orders"),
    activeOrders: document.querySelector("#active-orders"),
    deliveredOrders: document.querySelector("#delivered-orders"),
    averageTime: document.querySelector("#average-time"),

    recordCount: document.querySelector("#record-count"),
    timing: document.querySelector("#timing"),
    footerTiming: document.querySelector("#footer-timing"),

    previousButton: document.querySelector("#previous-button"),
    nextButton: document.querySelector("#next-button"),
    pageInfo: document.querySelector("#page-info"),

    emptyMessage: document.querySelector("#empty-message"),
    errorMessage: document.querySelector("#error-message")
};


// =====================================================
// SECURITY
// =====================================================

function escapeHTML(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


// =====================================================
// TOAST
// =====================================================

function showToast(title, message) {
    const existingToast =
        document.querySelector(".toast");

    if (existingToast) {
        existingToast.remove();
    }

    const toast =
        document.createElement("div");

    toast.className = "toast";

    toast.setAttribute(
        "role",
        "status"
    );

    toast.setAttribute(
        "aria-live",
        "polite"
    );

    toast.innerHTML = `
        <span class="toast-icon">
            ✓
        </span>

        <div class="toast-content">

            <div class="toast-title">
                ${escapeHTML(title)}
            </div>

            <div class="toast-message">
                ${escapeHTML(message)}
            </div>

        </div>
    `;

    document.body.appendChild(toast);

    clearTimeout(
        state.toastTimer
    );

    state.toastTimer =
        setTimeout(() => {

            toast.classList.add(
                "toast-hide"
            );

            setTimeout(() => {
                toast.remove();
            }, 300);

        }, CONFIG.TOAST_DURATION_MS);
}


// =====================================================
// DASHBOARD
// =====================================================

function updateDashboard(records) {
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
        total === 0
            ? 0
            : Math.round(
                  records.reduce(
                      (sum, record) =>
                          sum + record.deliveryTime,
                      0
                  ) / total
              );

    elements.totalOrders.textContent =
        total.toLocaleString();

    elements.activeOrders.textContent =
        active.toLocaleString();

    elements.deliveredOrders.textContent =
        delivered.toLocaleString();

    elements.averageTime.textContent =
        `${average} min`;

    elements.recordCount.textContent =
        `${records.length.toLocaleString()} records`;
}


// =====================================================
// ORDER CARD
// =====================================================

function createOrderCard(record) {
    return `
        <article class="order-card">

            <div class="order-image-wrapper">

                <img
                    class="order-image"
                    src="${escapeHTML(record.image)}"
                    alt="${escapeHTML(record.customer)}"
                    onerror="this.style.display='none'"
                >

            </div>

            <div class="order-main">

                <span class="order-id">
                    #${escapeHTML(record.id)}
                </span>

                <h3>
                    ${escapeHTML(record.food)}
                </h3>

                <p>
                    ${escapeHTML(record.customer)}
                </p>

                <small>
                    ${escapeHTML(record.species)}
                </small>

            </div>

            <div class="order-details">

                <span class="status">
                    ${escapeHTML(record.status)}
                </span>

                <strong>
                    ₹${escapeHTML(
                        record.amount.toFixed(2)
                    )}
                </strong>

                <span>
                    ${escapeHTML(
                        record.deliveryTime
                    )} min
                </span>

            </div>

        </article>
    `;
}


// =====================================================
// PAGINATION
// =====================================================

function getPageRecords(records) {
    const start =
        (state.currentPage - 1) *
        CONFIG.PAGE_SIZE;

    const end =
        start + CONFIG.PAGE_SIZE;

    return records.slice(
        start,
        end
    );
}


function updatePagination(totalRecords) {
    const totalPages =
        Math.max(
            1,
            Math.ceil(
                totalRecords /
                CONFIG.PAGE_SIZE
            )
        );

    if (
        state.currentPage >
        totalPages
    ) {
        state.currentPage =
            totalPages;
    }

    elements.pageInfo.textContent =
        `Page ${state.currentPage} of ${totalPages}`;

    elements.previousButton.disabled =
        state.currentPage === 1;

    elements.nextButton.disabled =
        state.currentPage === totalPages;
}


// =====================================================
// RENDER
// =====================================================

function renderOrders() {
    const pageRecords =
        getPageRecords(
            state.filteredRecords
        );

    elements.orderList.innerHTML =
        pageRecords
            .map(createOrderCard)
            .join("");

    const hasResults =
        state.filteredRecords.length > 0;

    elements.emptyMessage.hidden =
        hasResults;

    elements.orderList.hidden =
        !hasResults;

    updatePagination(
        state.filteredRecords.length
    );
}


// =====================================================
// FILTER
// =====================================================

function applyFilters(
    showNotification = true
) {
    const startTime =
        performance.now();

    state.search =
        getSafeSearchValue(
            elements.searchInput.value
        );

    state.status =
        elements.statusFilter.value;

    state.currentPage = 1;

    state.filteredRecords =
        filterRecords(
            state.records,
            state.search,
            state.status
        );

    updateDashboard(
        state.filteredRecords
    );

    renderOrders();

    const duration =
        (
            performance.now() -
            startTime
        ).toFixed(2);

    elements.timing.textContent =
        `Filter + render: ${duration} ms`;

    elements.footerTiming.textContent =
        `${CONFIG.RECORD_COUNT.toLocaleString()} records • Last update: ${duration} ms`;

    if (showNotification) {
        showToast(
            "Filters updated",
            `${state.filteredRecords.length.toLocaleString()} orders found`
        );
    }
}


// =====================================================
// LOADING
// =====================================================

function showLoading() {
    elements.orderList.innerHTML = `
        <div class="loading-state">

            <h3>
                Loading delivery data...
            </h3>

            <p>
                Fetching data from Rick and Morty API
            </p>

        </div>
    `;

    elements.orderList.hidden = false;

    elements.emptyMessage.hidden =
        true;

    elements.errorMessage.hidden =
        true;
}


// =====================================================
// ERROR
// =====================================================

function showError(error) {
    console.error(error);

    elements.errorMessage.hidden =
        false;

    elements.errorMessage.textContent =
        "Unable to load delivery data from the API. Please try again.";

    elements.orderList.hidden =
        true;

    elements.emptyMessage.hidden =
        true;

    showToast(
        "Loading failed",
        "Unable to fetch delivery data"
    );
}


// =====================================================
// INITIALIZE
// =====================================================

async function initializeApp() {

    try {

        showLoading();

        const startTime =
            performance.now();

        elements.timing.textContent =
            "Fetching API data...";

        const characters =
            await fetchAllCharacters();

        const apiDuration =
            (
                performance.now() -
                startTime
            ).toFixed(2);

        elements.timing.textContent =
            `API fetch: ${apiDuration} ms`;

        const processingStart =
            performance.now();

        state.records =
            createStressDataset(
                characters,
                CONFIG.RECORD_COUNT
            );

        state.filteredRecords =
            [...state.records];

        updateDashboard(
            state.filteredRecords
        );

        renderOrders();

        const totalDuration =
            (
                performance.now() -
                startTime
            ).toFixed(2);

        const processingDuration =
            (
                performance.now() -
                processingStart
            ).toFixed(2);

        elements.timing.textContent =
            `${CONFIG.RECORD_COUNT.toLocaleString()} records • API: ${apiDuration} ms • Processing: ${processingDuration} ms • Total: ${totalDuration} ms`;

        elements.footerTiming.textContent =
            `${CONFIG.RECORD_COUNT.toLocaleString()} records • Loaded in ${totalDuration} ms`;

        showToast(
            "Delivery data loaded",
            `${CONFIG.RECORD_COUNT.toLocaleString()} records loaded in ${totalDuration} ms`
        );

    } catch (error) {

        showError(error);

    }
}


// =====================================================
// EVENTS
// =====================================================

elements.searchInput.addEventListener(
    "input",
    () => applyFilters(false)
);

elements.statusFilter.addEventListener(
    "change",
    () => applyFilters(true)
);


elements.previousButton.addEventListener(
    "click",
    () => {

        if (
            state.currentPage > 1
        ) {

            state.currentPage--;

            renderOrders();

            showToast(
                "Page changed",
                `Page ${state.currentPage}`
            );
        }
    }
);


elements.nextButton.addEventListener(
    "click",
    () => {

        const totalPages =
            Math.ceil(
                state.filteredRecords.length /
                CONFIG.PAGE_SIZE
            );

        if (
            state.currentPage <
            totalPages
        ) {

            state.currentPage++;

            renderOrders();

            showToast(
                "Page changed",
                `Page ${state.currentPage}`
            );
        }
    }
);


// =====================================================
// START
// =====================================================

initializeApp();