import { beforeEach, describe, expect, it } from "vitest";

import {
    loadFilters,
    saveFilters,
    loadSearchInput,
    saveSearchInput,
    loadPage,
    savePage,
    loadBookmarks,
    saveBookmarks
} from "../src/storage.js";


function createStorageMock() {
    const store = new Map();

    return {
        getItem(key) {
            return store.has(key)
                ? store.get(key)
                : null;
        },

        setItem(key, value) {
            store.set(key, String(value));
        },

        removeItem(key) {
            store.delete(key);
        },

        clear() {
            store.clear();
        }
    };
}


beforeEach(() => {
    globalThis.localStorage =
        createStorageMock();

    globalThis.sessionStorage =
        createStorageMock();
});


describe("Storage persistence", () => {

    it("saves and loads filters", () => {
        saveFilters({
            status: "Delivered"
        });

        expect(loadFilters()).toEqual({
            status: "Delivered"
        });
    });


    it("saves and loads search input", () => {
        saveSearchInput("Pizza");

        expect(loadSearchInput())
            .toBe("Pizza");
    });


    it("limits search input length", () => {
        const longValue = "a".repeat(100);

        saveSearchInput(longValue);

        expect(loadSearchInput().length)
            .toBe(50);
    });


    it("saves and loads page number", () => {
        savePage(5);

        expect(loadPage())
            .toBe(5);
    });


    it("rejects invalid page values", () => {
        savePage(-10);

        expect(loadPage())
            .toBe(1);
    });


    it("saves and loads bookmarks", () => {
        const bookmarks =
            new Set([
                "FD-000001",
                "FD-000002"
            ]);

        saveBookmarks(bookmarks);

        expect(loadBookmarks())
            .toEqual(
                new Set([
                    "FD-000001",
                    "FD-000002"
                ])
            );
    });


    it("removes duplicate bookmarks", () => {
        saveBookmarks([
            "FD-000001",
            "FD-000001",
            "FD-000002"
        ]);

        expect(loadBookmarks())
            .toEqual(
                new Set([
                    "FD-000001",
                    "FD-000002"
                ])
            );
    });

});