# Food Delivery Tracker

## Day 20 — Task 2
### Web Accessibility Audit

Food Delivery Tracker is a Vanilla JavaScript dashboard that consumes the public Rick and Morty API and processes exactly 40,000 delivery records.

Day 20 Task 2 adds accessibility improvements including ARIA labels, keyboard-navigable controls, visible focus states, accessible live regions, touch-friendly targets, reduced-motion support, and Lighthouse accessibility auditing.

## Features

- Asynchronous Rick and Morty API fetching
- Multiple API page requests
- Exactly 40,000 records
- Real-time search filtering
- Delivery status filtering
- Pagination
- Delivery statistics dashboard
- Mobile-first CSS architecture
- Responsive breakpoint layouts
- Touch-friendly controls
- Keyboard-accessible controls
- ARIA labels and live regions
- Visible keyboard focus states
- Screen-reader-friendly structure
- Reduced-motion accessibility support
- Lighthouse accessibility audit
- Desktop hover interactions
- Loading transitions
- Toast notifications
- Card micro-interactions
- Responsive order cards
- Responsive pagination
- Responsive toast notifications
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
- Git & GitHub
- GitHub Actions

## Day 20 Task 2 — Web Accessibility Audit

The dashboard follows accessibility-first improvements while maintaining the existing responsive design.

The application provides semantic HTML, accessible form controls, keyboard navigation support, visible focus indicators, live status announcements, and reduced-motion support.

## Accessibility Improvements

### ARIA Labels

Interactive controls include descriptive ARIA labels.

Examples include:

- Search delivery orders
- Filter orders by delivery status
- Order pagination
- Food delivery orders

This helps screen-reader users understand the purpose of interactive controls.

### Keyboard Navigation

The dashboard supports keyboard interaction through:

- Search input
- Status filter
- Pagination buttons
- Interactive controls
- Visible keyboard focus states

Keyboard users can identify the currently focused control using the visible focus outline.

### Focus Visibility

Keyboard focus styles are clearly visible.

The application uses:

```css
:focus-visible
This improves navigation for keyboard and assistive-technology users without unnecessarily changing mouse interactions.
Touch-Friendly Controls
Interactive controls maintain a minimum target height of approximately 44px.

This improves usability for:
- Mobile phones
- Tablets
- Touchscreen laptops
- Users with motor accessibility needs
Screen Reader Support
The application uses:
- Semantic HTML
- Screen-reader-only headings
- ARIA labels
- ARIA live regions
- Accessible status messages
- Accessible error messages
- Accessible pagination navigation
Dynamic information uses polite announcements where appropriate.

Errors use an assertive alert region so important failures can be communicated immediately.
Live Regions
Dynamic dashboard information uses:
aria-live="polite"

The error message uses:
role="alert"

This allows assistive technologies to receive important updates without requiring the user to manually search the page.
Reduced Motion
The application supports:
@media (prefers-reduced-motion: reduce)

Users who prefer reduced motion receive minimized animations and transitions.

This improves accessibility for users who may experience discomfort from excessive motion.
Lighthouse Audit
A Lighthouse audit was performed using Google Chrome DevTools.
Results
Category	Score
Accessibility	100/100
Best Practices	100/100
Performance	96/100
The Accessibility score reached 100/100.

Best Practices also reached 100/100.

Performance achieved 96/100 while processing and rendering the 40,000-record dataset.

The results demonstrate that the application maintains strong accessibility and production-quality browser practices while handling a large dataset.
Responsive Design
The application continues to use a mobile-first responsive design strategy.
Responsive Breakpoints
480px
- Two-column statistics
- Improved pagination layout
- Compact toast width
640px
- Two-column order cards
- Two-column search/filter controls
- Larger header layout
768px
- Four-column statistics
- Improved desktop spacing
- Horizontal dataset information layout
1024px
- Three-column order card grid
- Expanded desktop content spacing
- Larger dashboard presentation
Touch Interaction Adaptation
Desktop hover effects are enabled only when the device supports hover:
@media (hover: hover) and (pointer: fine)

Desktop users receive:
- Card elevation
- Image zoom
- Status badge movement
- Pagination hover effects
- Statistics card hover effects
Touch devices use:
@media (hover: none), (pointer: coarse)

Touch adaptations include:
- No dependency on hover
- Tap-scale feedback
- Touch-friendly buttons
- Stable focused form controls
This prevents desktop-only hover behavior from causing usability problems on phones and tablets.
Responsive Order Cards
Order cards automatically change their layout based on screen width.

Mobile:
- 1 column
Tablet:
- 2 columns
Desktop:
- 3 columns
Only visible paginated records are rendered to reduce unnecessary DOM work.
Responsive Controls
The search and status controls are stacked on small screens.

On larger screens they become a multi-column layout.

This keeps controls easy to use with touch input while making better use of desktop screen space.
Responsive Pagination
Pagination uses full-width buttons on small screens.

At larger breakpoints:
- Previous button aligns left
- Page information remains centered
- Next button aligns right
Buttons maintain large touch targets and clear focus states.
Responsive Toast
Toast notifications are full-width within safe mobile margins.

At larger screen sizes, the toast becomes a compact fixed-width notification positioned at the bottom-right.
Performance
The application handles exactly 40,000 records.

The dashboard measures:
- API fetch time
- Dataset processing time
- Total loading time
- Filter and render time
Performance timing is displayed directly in the application.
Lighthouse Performance
Lighthouse Performance score:

96/100

The application maintains strong performance while processing a large 40,000-record dataset.
Configuration
Application settings remain outside the main application logic in config.js.

Important settings include:
- RECORD_COUNT
- PAGE_SIZE
- MAX_SEARCH_LENGTH
- API_TIMEOUT_MS
- TOAST_DURATION_MS
- APP_ENV
- API_BASE_URL
Environment-specific settings are stored in:
.env.development
.env.production

Security
- Search input is limited to 50 characters.
- API values are escaped before HTML rendering.
- API requests use timeout protection.
- Invalid API responses are handled safely.
- External API data is treated as untrusted input.
- No API secrets are stored in frontend source code.
- Frontend environment variables contain only non-sensitive configuration.
- Dynamic HTML rendering uses safe escaping.
Error Handling
The application handles:
- API request failures
- API timeout
- Invalid API responses
- Empty datasets
- Empty search results
- Invalid dataset input
- Invalid environment values
Safe fallback values are used for invalid environment configuration.
Testing
Run the test suite:
npm test

Run production build and tests:
npm run check

The test suite covers:
- API data normalization
- API page fetching
- API error handling
- 40,000-record generation
- Unique record IDs
- Required record fields
- Search filtering
- Status filtering
- Empty search
- Unknown search
- Input length validation
- Empty dataset handling
- Large dataset filtering performance
- Accessibility utility classes
- Keyboard focus styles
- Touch target sizing
- Reduced-motion support
- Accessible search controls
- Accessible status filtering
- Accessible pagination
- ARIA live regions
- Accessible error messaging
- Accessible order list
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
GitHub Actions runs the production build and test suite on pushes and pull requests to the main branch.

The CI command is:
npm run check

Design Notes
The application follows a mobile-first approach instead of creating a desktop layout and shrinking it for mobile.

Accessibility is integrated into the interface rather than added as a separate layer.

Semantic HTML, ARIA labels, live regions, visible focus states, keyboard navigation, touch-friendly controls, and reduced-motion support work together to improve usability.

Hover interactions are separated from touch interactions using pointer and hover capability media queries.

This prevents mobile devices from relying on hover states that do not exist on touch screens.
Trade-offs
Accessibility
Adding ARIA labels, live regions, focus states, and screen-reader-only elements improves accessibility but increases HTML and CSS complexity.
Keyboard Navigation
Visible focus styles improve keyboard usability but require additional focus-specific CSS rules.
Touch Targets
Larger controls improve mobile accessibility but require additional spacing and may reduce the number of controls visible in a single row.
Reduced Motion
Supporting reduced-motion preferences improves accessibility but requires animations and transitions to have alternate behavior.
40,000 Records
The public API dataset is smaller than the required stress-test size, so normalized API records are repeated to create exactly 40,000 records.
Pagination
Only a limited number of records are rendered at once to reduce DOM work and improve responsiveness.
Lighthouse Performance
The application achieved 96/100 Performance rather than targeting an unnecessary 100/100 score. The priority is maintaining strong performance without sacrificing accessibility, functionality, or stability.
Project Goal
Day 20 Task 2 demonstrates how accessibility-focused HTML, CSS, ARIA attributes, keyboard navigation, touch-friendly controls, reduced-motion support, and Lighthouse auditing can improve a production-style Vanilla JavaScript application while maintaining responsive design, performance, security, testing, and large-dataset handling.