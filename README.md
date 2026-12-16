# Food Delivery Tracker

A responsive Food Delivery Tracker built using semantic HTML, CSS Flexbox, CSS Grid, and JavaScript.

## Day 17 Task 1

**Skill:** Semantic Layouts & Styling  
**Level:** 17  
**Records:** 25,000

## Features

- Responsive food delivery tracking dashboard
- Semantic HTML5 layout
- CSS Flexbox for navigation and filter controls
- CSS Grid for dashboard statistics and order cards
- Responsive typography using `clamp()`
- Search orders by customer, food, or order ID
- Filter orders by delivery status
- Pagination
- Dashboard statistics
- 25,000 generated delivery records
- Performance timing using `performance.now()`
- Input length validation
- Safe DOM rendering
- Error handling
- Empty-state handling
- Keyboard focus styles
- Mobile responsive layout

## Performance

The application generates and processes:

**25,000 delivery records**

The application measures record generation time using:

```javascript
performance.now()
Semantic HTML
The project uses semantic elements including:
- header
- nav
- main
- section
- article
- footer
This improves structure, accessibility, and maintainability.
CSS Layout
Flexbox
Used for:
- Header navigation
- Filter controls
- Statistics cards
- Pagination
- Footer layout
CSS Grid
Used for:
- Hero layout
- Dashboard statistics
- Order cards
- About section
Responsive Design
The layout adapts to:
- Desktop
- Tablet
- Mobile
Input Validation
Search input is limited to:
50 characters

Search values are trimmed and converted to lowercase before filtering.
Security
User-generated search values are safely handled.

Rendered values are escaped using an escapeHTML() utility before being inserted into the DOM.
Error Handling
The application includes:
- Data generation error handling
- Empty search result handling
- Disabled pagination controls
- Invalid/empty dataset handling
Edge Cases Tested
The test suite checks:
- 25,000 record generation
- Required record fields
- Unique record IDs
- Positive order amounts
- Valid delivery times
- Valid delivery statuses
- Empty dataset
- Large dataset generation
Testing
Run tests:
npm test

Run tests in watch mode:
npm run test:watch

Run production build and tests:
npm run check

Development
Install dependencies:
npm install

Start development server:
npm run dev

Build for production:
npm run build

Preview production build:
npm run preview

Project Structure
food-delivery-tracker/
│
├── index.html
├── config.js
├── package.json
├── README.md
│
├── src/
│   ├── main.js
│   └── style.css
│
├── tests/
│   └── tracker.test.js
│
└── public/

Design Notes
The design focuses on:
- Clear visual hierarchy
- Responsive spacing
- Readable typography
- Consistent cards
- Accessible focus indicators
- Mobile-first usability
- Simple navigation
- Clean semantic structure
Trade-offs
Generated Data
The application uses generated records instead of a backend database.

Advantage:
It allows performance testing with 25,000 records without requiring a server.

Trade-off:
The data is not persistent between page reloads.
Client-side Filtering
Filtering and pagination are performed in the browser.

Advantage:
Fast interaction for the current dataset.

Trade-off:
For much larger datasets, server-side filtering and pagination would be more scalable.
Vanilla JavaScript
The project does not use a frontend framework.

Advantage:
Low dependency overhead and simple architecture.

Trade-off:
More manual DOM management is required compared with frameworks.
Production Readiness
The project includes:
- Production build
- Automated tests
- Input validation
- Error handling
- Security-conscious DOM rendering
- Responsive design
- Performance measurement
- Configuration outside the main application logic
Quality Check
The following command runs both the production build and test suite:
npm run check

Current status:

Build: Passed
Tests: Passed
Records: 25,000
## Day 17 Task 2 – Interactivity with Vanilla JS

### Objective

Built an interactive dynamic dashboard component for the Food Delivery Tracker using zero external UI libraries and vanilla JavaScript.

### Task 2 Features

- Real-time search filtering
- Real-time delivery status filtering
- Dynamic dashboard statistics
- Total orders count
- Active orders count
- Delivered orders count
- Average delivery time
- Combined search + status filtering
- Pagination after filtering
- Filter and render performance timing
- 25,000 record dataset
- Empty result handling
- Input validation
- Safe HTML rendering
- Error handling
- Responsive dashboard interface

### Performance

The application handles 25,000 delivery records.

Filtering and rendering performance is measured using:

`performance.now()`

The dashboard displays the latest filter and render timing dynamically.

### Security

- Search input is limited to 50 characters.
- User-controlled values are escaped before being inserted into the DOM.
- No external UI libraries are used.
- Environment files are excluded through `.gitignore`.
- Invalid record counts are rejected.

### Edge Case Testing

The test suite covers:

- Empty dataset
- Empty search
- Unknown search
- Very long search input
- Search filtering
- Status filtering
- Combined filtering
- Unique record IDs
- Valid statuses
- Valid delivery times
- 25,000-record filtering performance

### Testing

```bash
npm test
Design Notes
The dashboard uses browser-native JavaScript APIs and keeps filtering logic separate from rendering logic. This makes the application easier to maintain while keeping the implementation lightweight.

The dashboard updates immediately whenever the search input or status filter changes.
Trade-offs
- Client-side filtering keeps the application simple and responsive for the 25,000-record requirement.
- Pagination prevents all records from being rendered simultaneously.
- Zero-library implementation reduces dependencies and bundle complexity.
- A backend database would be more suitable for much larger production datasets.
Task 2 Status
Completed
- Vanilla JavaScript interactivity
- Dynamic dashboard
- Real-time filtering
- 25,000 records
- Performance timing
- Validation
- Security checks
- Edge-case tests
- Production build
- GitHub Actions compatibility