# Food Delivery Tracker

## Day 20 — Task 1
### State Persistence — Local Storage

Food Delivery Tracker is a Vanilla JavaScript dashboard that consumes the public Rick and Morty API and processes exactly 40,000 delivery records.

Day 20 Task 1 adds persistent application state using `localStorage` and `sessionStorage` APIs for filters, bookmarks, search input, and pagination.

## Features

- Asynchronous Rick and Morty API fetching
- Multiple API page requests
- Exactly 40,000 records
- Real-time search filtering
- Delivery status filtering
- Pagination
- Persistent search input
- Persistent status filter
- Persistent bookmarks
- Persistent pagination state
- Local Storage integration
- Session Storage integration
- Delivery statistics dashboard
- Mobile-first responsive layouts
- Touch-friendly interactions
- Desktop hover interactions
- Loading transitions
- Toast notifications
- Reduced-motion accessibility support
- API timeout protection
- Error and empty-state handling
- Input validation
- Safe HTML rendering
- Performance timing
- Vitest testing
- Vite production build
- Environment-based configuration
- Absolute import aliases
- SVG asset processing
- GitHub Actions CI

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Vite
- Vitest
- Rick and Morty API
- Web Storage API
- Git & GitHub
- GitHub Actions

## Day 20 Task 1 — State Persistence

The application now preserves important user state between page loads.

### Local Storage

The following data is stored using `localStorage`:

- Delivery status filter
- Bookmarked orders

Local Storage allows these values to remain available after browser refreshes and future sessions.

### Session Storage

The following data is stored using `sessionStorage`:

- Search input
- Current pagination page

Session Storage keeps these values during the current browser session.

## Storage Keys

Storage keys are defined outside the application logic in `config.js`.

```text
food_tracker_filters_v1
food_tracker_bookmarks_v1
food_tracker_search_v1
food_tracker_page_v1
Storage Safety
Storage operations are wrapped in safe helper functions.

The application handles:
- Missing storage values
- Invalid JSON
- Invalid page numbers
- Invalid bookmark data
- Storage access failures
- Duplicate bookmarks
- Invalid search input
Invalid or corrupted storage values automatically fall back to safe defaults.
Search Persistence
Search input is validated before storage.

The maximum search length is:
50 characters

The stored search value is restored when the application starts.
Filter Persistence
The selected delivery status is stored in Local Storage.

When the application starts, the saved filter is restored automatically.

Supported statuses:
All
Preparing
Out for Delivery
Delivered
Cancelled

Bookmark Persistence
Users can bookmark delivery orders using the bookmark button.

Bookmarks are stored using Local Storage.

Example:
FD-000001
FD-000002
FD-000003

Bookmarks remain available after refreshing the application.

Duplicate bookmark values are removed automatically.
Pagination Persistence
The current page is stored using Session Storage.

When the application is refreshed during the same browser session, the previous page is restored when it is still valid.

Invalid page values safely fall back to page 1.
40,000 Records
The application now handles exactly:
40,000 records

The public API dataset is normalized and expanded to the required stress-test size.

Performance timing is displayed in the dashboard.

The application measures:
- API fetch time
- Dataset processing time
- Total loading time
- Filter/render time
Responsive Design
The application maintains the Day 19 mobile-first responsive layout.

Responsive breakpoints include:
- 480px
- 640px
- 768px
- 1024px
The interface supports:
- Mobile phones
- Tablets
- Desktop screens
Touch devices use active interaction feedback instead of relying on hover.
Accessibility
- Semantic HTML
- ARIA labels
- ARIA live regions
- Keyboard-friendly controls
- Visible focus states
- Touch-friendly controls
- Reduced-motion support
- Accessible loading states
- Accessible error states
Security
- Search input is limited to 50 characters.
- API values are escaped before HTML rendering.
- API requests use timeout protection.
- Invalid API responses are handled safely.
- External API data is treated as untrusted input.
- No sensitive API keys are stored in frontend code.
- Environment variables contain only non-sensitive configuration.
- Storage data is validated before use.
Error Handling
The application handles:
- API request failures
- API timeout
- Invalid API responses
- Empty datasets
- Empty search results
- Invalid storage data
- Invalid page values
- Invalid bookmark values
- Storage access failures
- Invalid environment values
Safe fallback values are used whenever persisted state is invalid.
Testing
Run all tests:
npm test

Run production build and tests:
npm run check

The test suite includes:
- API data normalization
- API page fetching
- API error handling
- 40,000-record dataset generation
- Unique record IDs
- Required record fields
- Search filtering
- Status filtering
- Empty search
- Unknown search
- Input length validation
- Empty dataset handling
- Large dataset filtering
- Filter persistence
- Search persistence
- Pagination persistence
- Bookmark persistence
- Duplicate bookmark handling
- Invalid storage values
Test Result
Current verification:
20 tests passed

Production Run
Install dependencies:
npm install

Start development server:
npm run dev

Create production build:
npm run build

Run complete verification:
npm run check

CI
GitHub Actions runs the production build and automated tests on pushes and pull requests to the main branch.

The CI verification command is:
npm run check

Design Notes
State persistence is separated from the main application logic using a dedicated:
src/storage.js

module.

This keeps storage operations reusable and easier to test.

The application uses:
localStorage

for persistent user preferences such as filters and bookmarks.

It uses:
sessionStorage

for temporary session state such as search input and pagination.
Trade-offs
Local Storage
Local Storage keeps user preferences after browser restarts, but it should not be used for sensitive information.
Session Storage
Session Storage is appropriate for temporary interface state, but the data is not expected to persist after the browser session ends.
Storage Validation
Validation adds a small amount of code but prevents corrupted storage values from breaking the application.
40,000 Records
The public API dataset is smaller than the required stress-test size, so normalized API records are repeated to create exactly 40,000 records.
Pagination
Only a limited number of records are rendered at once to reduce DOM work and maintain responsive performance.
Project Goal
Day 20 Task 1 demonstrates how browser storage APIs can preserve useful user state in a production-style Vanilla JavaScript application while maintaining performance, accessibility, security, testing, responsive design, and reliable error handling.