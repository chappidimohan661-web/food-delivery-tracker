# Food Delivery Tracker

## Day 19 — Task 2
### Mobile Breakpoint Layouts

Food Delivery Tracker is a Vanilla JavaScript dashboard that consumes the public Rick and Morty API and processes exactly 35,000 delivery records.

Day 19 Task 2 adds mobile-first CSS layouts, responsive breakpoints, touch-friendly interaction adaptations, responsive controls, and mobile accessibility improvements.

## Features

- Asynchronous Rick and Morty API fetching
- Multiple API page requests
- Exactly 35,000 records
- Real-time search filtering
- Delivery status filtering
- Pagination
- Delivery statistics dashboard
- Mobile-first CSS architecture
- Responsive breakpoint layouts
- Touch-friendly controls
- Touch-device interaction adaptations
- Desktop hover interactions
- Loading transitions
- Toast notifications
- Card micro-interactions
- Responsive order cards
- Responsive pagination
- Responsive toast notifications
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
- Git & GitHub
- GitHub Actions

## Day 19 Task 2 — Mobile Breakpoint Layouts

The dashboard follows a mobile-first responsive design strategy.

The base CSS layout is designed for small screens first and progressively expands through breakpoint-specific layouts.

### Mobile-First Strategy

The default layout targets mobile devices.

The application uses:

- Single-column statistics
- Single-column order cards
- Stacked search and filter controls
- Full-width touch-friendly buttons
- Responsive data information
- Full-width mobile toast notifications
- Touch-friendly spacing
- Minimum 44px-style interactive controls

Larger screen layouts are added through CSS media queries.

## Responsive Breakpoints

The project uses the following breakpoints:

### 480px

- Two-column statistics
- Improved pagination layout
- Compact toast width

### 640px

- Two-column order cards
- Two-column search/filter controls
- Larger header layout

### 768px

- Four-column statistics
- Improved desktop spacing
- Horizontal dataset information layout

### 1024px

- Three-column order card grid
- Expanded desktop content spacing
- Larger dashboard presentation

## Touch Interaction Adaptation

Desktop hover effects are enabled only when the device supports hover:

```css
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
- No unwanted image zoom
- Stable focused form controls
This prevents desktop-only hover behavior from causing usability problems on phones and tablets.
Responsive Order Cards
Order cards automatically change their layout based on screen width.

Mobile:
1 column

Tablet:
2 columns

Desktop:
3 columns

Only visible paginated records are rendered to reduce unnecessary DOM work.
Responsive Controls
The search and status controls are stacked on small screens.

On larger screens they become a multi-column layout.

This keeps the controls easy to use with touch input while making better use of desktop screen space.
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
Accessibility
- Semantic HTML structure
- ARIA labels and live regions
- Keyboard-friendly controls
- Visible focus states
- Touch-friendly interactive controls
- Reduced-motion support using prefers-reduced-motion
- Accessible loading and error states
Users who prefer reduced motion will have animations and transitions minimized.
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

Performance
The application handles exactly 35,000 records.

The dashboard measures:
- API fetch time
- Dataset processing time
- Total loading time
- Filter and render time
Performance timing is displayed directly in the application.

The Day 19 stress-test target is exactly 35,000 records.
Security
- Search input is limited to 50 characters.
- API values are escaped before HTML rendering.
- API requests use timeout protection.
- Invalid API responses are handled safely.
- External API data is treated as untrusted input.
- No API secrets are stored in frontend source code.
- Frontend environment variables contain only non-sensitive configuration.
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
- 35,000-record generation
- Unique record IDs
- Required record fields
- Search filtering
- Status filtering
- Empty search
- Unknown search
- Input length validation
- Empty dataset handling
- Large dataset filtering performance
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

The smallest screen layout is the foundation.

Additional layout capabilities are introduced using CSS media queries.

Hover interactions are separated from touch interactions using pointer and hover capability media queries.

This prevents mobile devices from relying on hover states that do not exist on touch screens.
Trade-offs
Mobile-First CSS
Mobile-first CSS improves small-screen usability and provides a simpler responsive foundation, but requires additional breakpoint rules for larger layouts.
Hover Adaptation
Desktop hover effects improve visual feedback, but they are not appropriate for touch devices. Pointer capability detection is therefore used to separate hover and touch behavior.
Touch Feedback
Small scale changes on active touch interactions provide feedback without requiring hover.
35,000 Records
The public API dataset is smaller than the required stress-test size, so normalized API records are repeated to create exactly 35,000 records.
Pagination
Only a limited number of records are rendered at once to reduce DOM work and improve responsiveness.
Responsive Toast
Mobile notifications use a wider layout for readability, while desktop notifications use a compact fixed-width presentation.
Project Goal
Day 19 Task 2 demonstrates how mobile-first CSS breakpoint layouts and touch-friendly interaction adaptations can make a production-style Vanilla JavaScript application responsive across phones, tablets, and desktop devices while maintaining performance, accessibility, security, testing, and responsive design.