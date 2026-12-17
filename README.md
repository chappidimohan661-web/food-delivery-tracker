# Food Delivery Tracker

## Day 18 - Task 1
### Asynchronous Fetch Operations

Food Delivery Tracker is a vanilla JavaScript dashboard that consumes the public Rick and Morty API and converts the API data into a food delivery tracking dataset.

## Features

- Asynchronous API fetching using `fetch`
- Rick and Morty public API integration
- Multiple API page requests
- 30,000 record stress dataset
- Real-time search filtering
- Delivery status filtering
- Pagination
- Delivery statistics dashboard
- API loading and error handling
- Empty-state handling
- Search input validation
- HTML escaping for safe rendering
- API timeout protection
- Performance timing
- Responsive design
- Automated tests with Vitest
- Production build with Vite
- GitHub Actions CI on every push

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Vite
- Vitest
- Rick and Morty API
- GitHub Actions
- Git & GitHub

## API

External API:

Rick and Morty API

The application fetches character records asynchronously and transforms them into delivery records.

The original API dataset is expanded into a synthetic stress dataset of exactly **30,000 records** for performance testing.

## Performance

The application measures:

- API fetch time
- Dataset processing time
- Total loading time
- Filter and render time

The dashboard displays the measured timing directly in the UI.

## Security

- Search input is limited to 50 characters.
- API values are escaped before HTML rendering.
- API requests use a timeout.
- Invalid API responses are handled safely.
- No sensitive credentials are stored in frontend code.
- External API data is treated as untrusted input.

## Error Handling

The application handles:

- API request failures
- Invalid API responses
- Empty datasets
- Empty search results
- API timeout
- Invalid dataset input

## Testing

Run tests:

```bash
npm test
Run production build and tests:
npm run check

Production Run
Install dependencies:
npm install

Run development server:
npm run dev

Create production build:
npm run build

Test Coverage
The test suite verifies:
- API data normalization
- Multiple API page fetching
- API error handling
- 30,000 record generation
- Unique record IDs
- Required record fields
- Search filtering
- Status filtering
- Empty search behavior
- Unknown search behavior
- Input length validation
- Empty dataset handling
- 30,000-record filtering performance
Trade-offs
Rick and Morty API
A public API was selected because it provides realistic asynchronous network data without requiring API keys.
Synthetic 30,000 Records
The API contains fewer records than the required stress-test size, so the application repeats normalized API records to create exactly 30,000 records.
Client-side Filtering
Filtering is performed in the browser to demonstrate real-time Vanilla JavaScript interaction and performance.
Pagination
Only a small number of records are rendered at a time to reduce unnecessary DOM work.
CI
GitHub Actions automatically runs:
npm run check

on pushes and pull requests to the main branch.
Project Goal
The goal of Day 18 is to demonstrate asynchronous JavaScript, external API consumption, large dataset processing, error handling, security, testing, and performance measurement using a production-style frontend workflow.