import { describe, expect, test } from "vitest";
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf-8");
const css = readFileSync("src/style.css", "utf-8");

describe("Web Accessibility Audit", () => {
    test("should include screen-reader-only utility", () => {
        expect(css).toContain(".sr-only");
    });

    test("should include visible keyboard focus styles", () => {
        expect(css).toContain(":focus-visible");
        expect(css).toContain("outline: 3px solid var(--primary)");
    });

    test("should support accessible touch target sizes", () => {
        expect(css).toContain("min-height: 44px");
    });

    test("should include reduced motion support", () => {
        expect(css).toContain(
            "@media (prefers-reduced-motion: reduce)"
        );
    });

    test("should contain accessible search input", () => {
        expect(html).toContain(
            'aria-label="Search delivery orders"'
        );
    });

    test("should contain accessible status filter", () => {
        expect(html).toContain(
            'aria-label="Filter orders by delivery status"'
        );
    });

    test("should contain accessible pagination navigation", () => {
        expect(html).toContain(
            'aria-label="Order pagination"'
        );
    });

    test("should contain live status information", () => {
        expect(html).toContain(
            'aria-live="polite"'
        );
    });

    test("should contain accessible error messaging", () => {
        expect(html).toContain(
            'role="alert"'
        );
    });

    test("should contain accessible order list", () => {
        expect(html).toContain(
            'aria-labelledby="orders-heading"'
        );
    });
});