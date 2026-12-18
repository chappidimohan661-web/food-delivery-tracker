# Food Delivery Tracker

## Day 19 — Task 1
### Vite Configuration Environments

Food Delivery Tracker is a Vanilla JavaScript dashboard that consumes the public Rick and Morty API and processes exactly 35,000 delivery records.

Day 19 Task 1 adds Vite configuration environments, absolute imports, build optimization, environment-based settings, SVG asset processing, and optimized production builds.

## Features

- Asynchronous Rick and Morty API fetching
- Multiple API page requests
- Exactly 35,000 records
- Real-time search filtering
- Delivery status filtering
- Pagination
- Delivery statistics dashboard
- Loading transitions
- Toast notifications
- CSS micro-interactions
- Responsive design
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
- Optimized asset processing
- SVG application asset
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

## Day 19 Task 1 — Vite Configuration

The project uses a dedicated `vite.config.js` file to configure development and production environments.

### Vite Configuration Includes

- Absolute import aliases
- Production build optimization
- JavaScript target configuration
- CSS minification
- Asset processing
- Source map configuration
- Chunk size warning configuration
- Development server configuration
- Preview server configuration
- Relative production base path

## Absolute Imports

The project uses Vite aliases to avoid long relative import paths.

Available aliases:

- `@` → `src`
- `@config` → `config.js`
- `@api` → `src/api.js`
- `@styles` → `src/style.css`
- `@assets` → `src/assets`

Example:

```javascript
import { CONFIG } from "@config";

import {
    fetchAllCharacters,
    createStressDataset,
    filterRecords,
    getSafeSearchValue
} from "@api";
Environment Configuration
Environment-specific settings are stored outside the main application logic.
Development Environment
.env.development
VITE_APP_ENV=development
VITE_API_TIMEOUT=10000
VITE_RECORD_COUNT=35000

Production Environment
.env.production
VITE_APP_ENV=production
VITE_API_TIMEOUT=10000
VITE_RECORD_COUNT=35000

Vite automatically loads the environment file according to the selected build mode.

Frontend environment variables use the VITE_ prefix.

No secrets or private credentials are stored in frontend environment files.
Application Configuration
config.js reads environment variables through Vite.

Important settings include:
- RECORD_COUNT
- PAGE_SIZE
- MAX_SEARCH_LENGTH
- API_TIMEOUT_MS
- TOAST_DURATION_MS
- APP_ENV
- API_BASE_URL
The application falls back to safe default values when environment values are missing or invalid.
Build Optimization
Production builds are optimized using Vite configuration.

Optimization includes:
- ES2022 build target
- JavaScript minification
- CSS minification
- Asset processing
- Relative asset paths
- Compressed size reporting
- Chunk size monitoring
- Production source-map control
Development builds retain source maps for easier debugging.

Production builds disable unnecessary source maps for a smaller deployment footprint.
Asset Processing
The project includes an SVG application asset:
src/assets/app-icon.svg

The SVG asset is imported through the Vite asset pipeline:
import appIcon from "@assets/app-icon.svg";

Vite processes and bundles the asset during production builds.
Performance
The application handles exactly 35,000 records.

The dashboard measures:
- API fetch time
- Dataset processing time
- Total loading time
- Filter and render time
Performance timing is displayed directly in the application.

The required stress-test dataset was increased from 30,000 records to 35,000 records for Day 19 Task 1.
Security
- Search input is limited to 50 characters.
- API values are escaped before HTML rendering.
- API requests use timeout protection.
- Invalid API responses are handled safely.
- External API data is treated as untrusted input.
- No API secrets are stored in frontend source code.
- Environment variables are used only for non-sensitive frontend configuration.
Error Handling
The application handles:
- API request failures
- API timeout
- Invalid API responses
- Empty datasets
- Empty search results
- Invalid dataset input
- Invalid environment values
Safe fallback configuration values are used when environment settings are invalid.
Accessibility
- Semantic HTML structure
- ARIA labels and live regions
- Keyboard-friendly controls
- Visible focus states
- Reduced-motion support using prefers-reduced-motion
- Accessible loading and error states
Users who prefer reduced motion will have animations and transitions minimized.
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

The workflow uses Node.js and installs dependencies using npm ci.
Design Notes
The project keeps configuration separate from application logic.

Vite aliases make imports easier to maintain as the project grows.

Environment files allow development and production settings to be managed independently.

Build optimization is handled through Vite instead of adding unnecessary build tools.

SVG assets are processed through the Vite asset pipeline.
Trade-offs
Environment Variables
Vite environment variables are useful for compile-time configuration, but values using the VITE_ prefix are exposed to the frontend.

Therefore, no secrets are stored in these variables.
Absolute Imports
Aliases improve code readability and reduce relative path complexity, but they require Vite configuration.
Asset Processing
Using Vite's asset pipeline provides optimized production assets, but asset paths should be managed through imports rather than arbitrary runtime paths.
35,000 Records
The public API dataset is smaller than the required stress-test size, so normalized API records are repeated to create exactly 35,000 records.
Pagination
Only a limited number of records are rendered at once to reduce unnecessary DOM work.
Build Optimization
Production minification improves deployment size and performance, while development source maps are retained for debugging.
Project Goal
Day 19 Task 1 demonstrates how Vite configuration environments, absolute imports, build optimization, environment-based settings, and asset processing can improve a production-style Vanilla JavaScript application while maintaining performance, accessibility, security, testing, and responsive design.