import { describe, expect, it } from "vitest";
import { normalizeYouTube } from "./normalizeYouTube.js";

describe("normalizeYouTube", () => {
  it.each([
    "abc123",
    "https://youtu.be/abc123",
    "https://youtube.com/watch?v=abc123",
    "https://www.youtube.com/watch?v=abc123",
    "https://m.youtube.com/shorts/abc123",
    "https://www.youtube-nocookie.com/embed/abc123",
  ])("reads the video id from %s", (input) => {
    expect(normalizeYouTube(input).id).toBe("abc123");
  });

  it.each([
    "https://youtube.com.example.org/embed/abc123",
    "https://notyoutube.com/embed/abc123",
    "https://youtu.be.example.org/abc123",
  ])("does not treat %s as YouTube", (input) => {
    expect(normalizeYouTube(input).id).not.toBe("abc123");
  });
});

it("reads old links stored without protocol", () => {
  expect(
    normalizeYouTube("//www.youtube.com/embed/dQw4w9WgXcQ?rel=0").id,
  ).toBe("dQw4w9WgXcQ");
});
