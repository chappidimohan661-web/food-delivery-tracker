# Food Delivery Tracker

## Day 18 — Task 2
### Aesthetic CSS Micro-effects

Food Delivery Tracker is a Vanilla JavaScript dashboard that consumes the public Rick and Morty API and processes exactly 30,000 delivery records.

Day 18 Task 2 adds subtle CSS micro-interactions, loading transitions, toast notification panels, responsive effects, and accessible reduced-motion support.

## Features

- Asynchronous Rick and Morty API fetching
- Multiple API page requests
- Exactly 30,000 records
- Real-time search filtering
- Delivery status filtering
- Pagination
- Delivery statistics dashboard
- Loading transition and animated spinner
- Toast notification animation
- Card entrance animations
- Card hover micro-interactions
- Image hover effects
- Input focus transitions
- Pagination button interactions
- Status badge micro-interactions
- Responsive design
- Reduced-motion accessibility support
- API timeout protection
- Error and empty-state handling
- Input validation
- Safe HTML rendering
- Performance timing
- Vitest testing
- Vite production build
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

## Day 18 Task 2 — Aesthetic Micro-effects

The dashboard uses CSS animations and transitions to improve the user experience without using external UI libraries.

### Loading Effects

The loading state includes:

- Fade-in transition
- Animated circular spinner
- Subtle loading text pulse

### Toast Notifications

The application displays animated toast panels for:

- Successful API loading
- Filter updates
- Page changes
- API loading failures

Toast notifications automatically disappear after the configured duration.

### Card Micro-interactions

Delivery cards include:

- Entrance animation
- Hover elevation
- Subtle scale effect
- Image zoom effect
- Status badge interaction
- Amount emphasis on hover

### Form Micro-interactions

Search and filter controls include:

- Hover border transition
- Focus border transition
- Focus ring
- Small upward movement on focus

### Pagination Micro-interactions

Pagination buttons include:

- Hover elevation
- Background transition
- Press-scale effect

## Configuration

Application settings are maintained outside the main application logic in `config.js`.

Important settings include:

- `RECORD_COUNT: 30000`
- `PAGE_SIZE: 20`
- `MAX_SEARCH_LENGTH: 50`
- `API_TIMEOUT_MS: 10000`
- `TOAST_DURATION_MS: 3000`

## Performance

The application handles exactly **30,000 records**.

The dashboard measures:

- API fetch time
- Dataset processing time
- Total loading time
- Filter and render time

Performance timing is displayed directly in the application.

## Security

- Search input is limited to 50 characters.
- API values are escaped before HTML rendering.
- API requests use timeout protection.
- Invalid API responses are handled safely.
- No API secrets are stored in frontend source code.
- External API data is treated as untrusted input.

## Error Handling

The application handles:

- API request failures
- API timeout
- Invalid API responses
- Empty datasets
- Empty search results
- Invalid dataset input

## Accessibility

- Semantic HTML structure
- ARIA labels and live regions
- Keyboard-friendly controls
- Visible focus states
- Reduced-motion support using `prefers-reduced-motion`

Users who prefer reduced motion will have animations and transitions minimized.

## Testing

Run the test suite:

```bash
npm test
Run production build and tests:
npm run check

The test suite covers:
- API data normalization
- API page fetching
- API error handling
- 30,000-record generation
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
The micro-effects are intentionally subtle so that they improve feedback without distracting from the delivery dashboard.

Animations are implemented with CSS keyframes and transitions rather than external animation libraries.

The application also respects the user's operating-system reduced-motion preference.
Trade-offs
CSS-only Visual Effects
CSS animations and transitions were selected instead of external animation libraries to keep the application lightweight.
Toast Notifications
Toast panels provide immediate feedback without interrupting the user's workflow.
30,000 Records
The public API dataset is smaller than the required stress-test size, so normalized API records are repeated to create exactly 30,000 records.
Pagination
Only a limited number of records are rendered at once to reduce unnecessary DOM work.
Project Goal
Day 18 Task 2 demonstrates how aesthetic CSS micro-effects can improve a production-style Vanilla JavaScript application while maintaining performance, accessibility, security, testing, and responsive design.