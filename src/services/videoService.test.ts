import { describe, expect, it } from "vitest";
import { fetchVideoCatalog, searchVideos } from "./videoService";

describe("videoService", () => {
  it("returns the mocked video catalog", async () => {
    const catalog = await fetchVideoCatalog();

    expect(catalog.featured.title).toBe("Top Espresso Machine Review");
    expect(catalog.featured.thumbnailUrl).toBeTruthy();
    expect(catalog.related).toHaveLength(3);
    expect(catalog.more).toHaveLength(8);
    expect(catalog.more[0]).toHaveProperty("id");
    expect(catalog.more[0]).toHaveProperty("thumbnailUrl");
  });

  it("filters mock data when searching without an API key", async () => {
    const results = await searchVideos("brew");

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((video) => video.title.toLowerCase().includes("brew"))).toBe(true);
    expect(results.every((video) => Boolean(video.thumbnailUrl))).toBe(true);
  });

  it("returns an empty array when search term is blank", async () => {
    const results = await searchVideos("   ");
    expect(results).toHaveLength(0);
  });
});
