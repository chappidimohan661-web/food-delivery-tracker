import { CONFIG } from "../config.js";

const state = {
    allRecords: [],
    filteredRecords: [],
    currentPage: 1
};


// =====================================================
// DATA GENERATION
// =====================================================

const customers = [
    "Rahul",
    "Priya",
    "Arjun",
    "Sneha",
    "Kiran",
    "Ananya",
    "Vijay",
    "Divya",
    "Rohit",
    "Keerthi"
];

const foods = [
    "Chicken Biryani",
    "Paneer Pizza",
    "Veg Burger",
    "Masala Dosa",
    "Chicken Noodles",
    "Paneer Butter Masala",
    "Veg Fried Rice",
    "Chicken Wrap",
    "Mushroom Biryani",
    "Cheese Sandwich"
];


function generateRecords(count) {
    const records = [];

    for (let i = 1; i <= count; i++) {
        const status =
            CONFIG.STATUSES[(i - 1) % CONFIG.STATUSES.length];

        records.push({
            id: i,
            customer: customers[(i - 1) % customers.length],
            food: foods[(i - 1) % foods.length],
            status,
            amount: 120 + ((i * 37) % 680),
            deliveryTime: 20 + ((i * 7) % 41)
        });
    }

    return records;
}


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
// INPUT VALIDATION
// =====================================================

function getSafeSearchValue(value) {
    return String(value)
        .slice(0, CONFIG.MAX_SEARCH_LENGTH)
        .trim()
        .toLowerCase();
}


// =====================================================
// SECURITY
// =====================================================

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


// =====================================================
// FILTERING
// =====================================================

function filterRecords() {
    const searchValue = getSafeSearchValue(
        elements.searchInput.value
    );

    const selectedStatus = elements.statusFilter.value;

    state.filteredRecords = state.allRecords.filter((record) => {

        const matchesSearch =
            record.customer.toLowerCase().includes(searchValue) ||
            record.food.toLowerCase().includes(searchValue) ||
            String(record.id).includes(searchValue);

        const matchesStatus =
            selectedStatus === "All" ||
            record.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    state.currentPage = 1;

    renderOrders();
}


// =====================================================
// STATUS CLASS
// =====================================================

function getStatusClass(status) {
    if (status === "Delivered") {
        return "delivered";
    }

    if (status === "Out for Delivery") {
        return "out";
    }

    if (status === "Cancelled") {
        return "cancelled";
    }

    return "";
}


// =====================================================
// RENDER ORDERS
// =====================================================

function renderOrders() {
    const totalPages = Math.max(
        1,
        Math.ceil(
            state.filteredRecords.length /
            CONFIG.PAGE_SIZE
        )
    );

    if (state.currentPage > totalPages) {
        state.currentPage = totalPages;
    }

    const start =
        (state.currentPage - 1) *
        CONFIG.PAGE_SIZE;

    const pageRecords =
        state.filteredRecords.slice(
            start,
            start + CONFIG.PAGE_SIZE
        );

    elements.orderList.innerHTML = "";

    if (pageRecords.length === 0) {
        elements.emptyMessage.hidden = false;
    } else {
        elements.emptyMessage.hidden = true;

        pageRecords.forEach((record) => {
            const article = document.createElement("article");

            article.className = "order-card";

            article.innerHTML = `
                <div class="order-top">
                    <div>
                        <span class="order-id">
                            Order #${escapeHTML(record.id)}
                        </span>

                        <h3>
                            ${escapeHTML(record.customer)}
                        </h3>
                    </div>

                    <span class="status-badge ${getStatusClass(record.status)}">
                        ${escapeHTML(record.status)}
                    </span>
                </div>

                <div class="order-details">
                    <span>🍽️ ${escapeHTML(record.food)}</span>
                    <span>💰 ₹${escapeHTML(record.amount)}</span>
                    <span>🕒 ${escapeHTML(record.deliveryTime)} minutes</span>
                </div>
            `;

            elements.orderList.appendChild(article);
        });
    }

    elements.recordCount.textContent =
        `${state.filteredRecords.length.toLocaleString()} records`;

    elements.pageInfo.textContent =
        `Page ${state.currentPage} of ${totalPages}`;

    elements.previousButton.disabled =
        state.currentPage === 1;

    elements.nextButton.disabled =
        state.currentPage === totalPages;
}


// =====================================================
// DASHBOARD
// =====================================================

function updateDashboard() {
    const total = state.allRecords.length;

    const active =
        state.allRecords.filter(
            (record) => record.status === "Out for Delivery"
        ).length;

    const delivered =
        state.allRecords.filter(
            (record) => record.status === "Delivered"
        ).length;

    const totalDeliveryTime =
        state.allRecords.reduce(
            (sum, record) => sum + record.deliveryTime,
            0
        );

    const average =
        total > 0
            ? Math.round(totalDeliveryTime / total)
            : 0;

    elements.totalOrders.textContent =
        total.toLocaleString();

    elements.activeOrders.textContent =
        active.toLocaleString();

    elements.deliveredOrders.textContent =
        delivered.toLocaleString();

    elements.averageTime.textContent =
        `${average} min`;
}


// =====================================================
// ERROR HANDLING
// =====================================================

function showError(message) {
    elements.errorMessage.textContent = message;
    elements.errorMessage.hidden = false;
}

function hideError() {
    elements.errorMessage.hidden = true;
}


// =====================================================
// INITIALIZE
// =====================================================

function initializeApp() {
    const startTime = performance.now();

    try {
        state.allRecords =
            generateRecords(CONFIG.RECORD_COUNT);

        state.filteredRecords =
            [...state.allRecords];

        updateDashboard();
        renderOrders();

        const endTime = performance.now();
        const elapsed =
            (endTime - startTime).toFixed(2);

        elements.timing.textContent =
            `Loaded 25,000 records in ${elapsed} ms`;

        elements.footerTiming.textContent =
            `25,000 records processed in ${elapsed} ms`;

        hideError();

    } catch (error) {
        console.error(error);

        showError(
            "Unable to load delivery records. Please refresh the page."
        );
    }
}


// =====================================================
// EVENT LISTENERS
// =====================================================

elements.searchInput.addEventListener(
    "input",
    filterRecords
);

elements.statusFilter.addEventListener(
    "change",
    filterRecords
);

elements.previousButton.addEventListener(
    "click",
    () => {
        if (state.currentPage > 1) {
            state.currentPage--;
            renderOrders();
        }
    }
);

elements.nextButton.addEventListener(
    "click",
    () => {
        const totalPages = Math.ceil(
            state.filteredRecords.length /
            CONFIG.PAGE_SIZE
        );

        if (state.currentPage < totalPages) {
            state.currentPage++;
            renderOrders();
        }
    }
);


// =====================================================
// START APPLICATION
// =====================================================

initializeApp();