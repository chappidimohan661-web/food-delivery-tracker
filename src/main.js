import { CONFIG } from "../config.js";

const state = {
    records: [],
    filteredRecords: [],
    currentPage: 1,
    search: "",
    status: CONFIG.DEFAULT_STATUS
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
// DATA GENERATION
// =====================================================

function generateRecords(count) {
    if (!Number.isInteger(count) || count < 0) {
        throw new Error("Invalid record count.");
    }

    const statuses = CONFIG.STATUSES;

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

    const records = [];

    for (let index = 1; index <= count; index++) {
        const status = statuses[index % statuses.length];

        records.push({
            id: index,
            customer: `Customer ${index}`,
            food: foods[index % foods.length],
            status,
            amount: Number((150 + ((index * 37) % 850)).toFixed(2)),
            deliveryTime: 20 + (index % 41)
        });
    }

    return records;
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
// INPUT VALIDATION
// =====================================================

function getSafeSearchValue(value) {
    return String(value ?? "")
        .trim()
        .slice(0, CONFIG.MAX_SEARCH_LENGTH);
}


// =====================================================
// FILTERING
// =====================================================

function filterRecords(records, searchValue, statusValue) {
    const search = getSafeSearchValue(searchValue).toLowerCase();

    return records.filter((record) => {
        const matchesSearch =
            search === "" ||
            record.customer.toLowerCase().includes(search) ||
            record.food.toLowerCase().includes(search) ||
            String(record.id).includes(search);

        const matchesStatus =
            statusValue === CONFIG.DEFAULT_STATUS ||
            record.status === statusValue;

        return matchesSearch && matchesStatus;
    });
}


// =====================================================
// DASHBOARD UPDATE
// =====================================================

function updateDashboard(records) {
    const total = records.length;

    const active = records.filter(
        (record) =>
            record.status === "Preparing" ||
            record.status === "Out for Delivery"
    ).length;

    const delivered = records.filter(
        (record) => record.status === "Delivered"
    ).length;

    const average =
        total === 0
            ? 0
            : Math.round(
                  records.reduce(
                      (sum, record) => sum + record.deliveryTime,
                      0
                  ) / total
              );

    elements.totalOrders.textContent = total.toLocaleString();
    elements.activeOrders.textContent = active.toLocaleString();
    elements.deliveredOrders.textContent = delivered.toLocaleString();
    elements.averageTime.textContent = `${average} min`;

    elements.recordCount.textContent =
        `${records.length.toLocaleString()} records`;
}


// =====================================================
// ORDER CARD
// =====================================================

function createOrderCard(record) {
    return `
        <article class="order-card">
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
            </div>

            <div class="order-details">
                <span class="status">
                    ${escapeHTML(record.status)}
                </span>

                <strong>
                    ₹${escapeHTML(record.amount.toFixed(2))}
                </strong>

                <span>
                    ${escapeHTML(record.deliveryTime)} min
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
        (state.currentPage - 1) * CONFIG.PAGE_SIZE;

    const end = start + CONFIG.PAGE_SIZE;

    return records.slice(start, end);
}

function updatePagination(totalRecords) {
    const totalPages = Math.max(
        1,
        Math.ceil(totalRecords / CONFIG.PAGE_SIZE)
    );

    if (state.currentPage > totalPages) {
        state.currentPage = totalPages;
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
    const pageRecords = getPageRecords(state.filteredRecords);

    elements.orderList.innerHTML = pageRecords
        .map(createOrderCard)
        .join("");

    const hasResults = state.filteredRecords.length > 0;

    elements.emptyMessage.hidden = hasResults;
    elements.orderList.hidden = !hasResults;

    updatePagination(state.filteredRecords.length);
}


// =====================================================
// REAL-TIME DASHBOARD UPDATE
// =====================================================

function applyFilters() {
    const startTime = performance.now();

    state.search = getSafeSearchValue(
        elements.searchInput.value
    );

    state.status = elements.statusFilter.value;
    state.currentPage = 1;

    state.filteredRecords = filterRecords(
        state.records,
        state.search,
        state.status
    );

    updateDashboard(state.filteredRecords);
    renderOrders();

    const endTime = performance.now();
    const duration = (endTime - startTime).toFixed(2);

    elements.timing.textContent =
        `Filter + render: ${duration} ms`;

    elements.footerTiming.textContent =
        `25,000 records • Last update: ${duration} ms`;
}


// =====================================================
// EVENT LISTENERS
// =====================================================

elements.searchInput.addEventListener(
    "input",
    applyFilters
);

elements.statusFilter.addEventListener(
    "change",
    applyFilters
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
            state.filteredRecords.length / CONFIG.PAGE_SIZE
        );

        if (state.currentPage < totalPages) {
            state.currentPage++;
            renderOrders();
        }
    }
);


// =====================================================
// INITIALIZATION
// =====================================================

function initializeApp() {
    try {
        const startTime = performance.now();

        state.records = generateRecords(
            CONFIG.RECORD_COUNT
        );

        state.filteredRecords = [...state.records];

        updateDashboard(state.filteredRecords);
        renderOrders();

        const endTime = performance.now();
        const duration = (endTime - startTime).toFixed(2);

        elements.timing.textContent =
            `Loaded 25,000 records in ${duration} ms`;

        elements.footerTiming.textContent =
            `25,000 records • Loaded in ${duration} ms`;

    } catch (error) {
        console.error(error);

        elements.errorMessage.hidden = false;
        elements.errorMessage.textContent =
            "Unable to load delivery records. Please try again.";

        elements.orderList.hidden = true;
        elements.emptyMessage.hidden = true;
    }
}

initializeApp();