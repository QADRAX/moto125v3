import { describe, expect, it } from "vitest";
import { esMessages } from "./es.js";
import { formatMessage, mergeMessages } from "./merge.js";

describe("formatMessage", () => {
  it("replaces named placeholders", () => {
    expect(formatMessage("Hola {name}", { name: "Ana" })).toBe("Hola Ana");
  });

  it("leaves unknown placeholders", () => {
    expect(formatMessage("Hola {name}", {})).toBe("Hola {name}");
  });

  it("stringifies numbers", () => {
    expect(formatMessage("{count} modelos", { count: 3 })).toBe("3 modelos");
  });
});

describe("mergeMessages", () => {
  it("returns defaults without overrides", () => {
    expect(mergeMessages(esMessages)).toBe(esMessages);
  });

  it("deep-merges partial overrides", () => {
    const merged = mergeMessages(esMessages, {
      pagination: { next: "Next" },
      search: { title: "Search" },
    });
    expect(merged.pagination.next).toBe("Next");
    expect(merged.pagination.previous).toBe(esMessages.pagination.previous);
    expect(merged.search.title).toBe("Search");
    expect(merged.search.placeholder).toBe(esMessages.search.placeholder);
  });
});

describe("esMessages", () => {
  it("has required top-level namespaces", () => {
    expect(esMessages.common.more).toBeTruthy();
    expect(esMessages.pagination.previous).toBeTruthy();
    expect(esMessages.fichaTecnica.fields.wheelbase).toBeTruthy();
  });
});
