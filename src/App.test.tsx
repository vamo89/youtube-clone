import type { VideoSummary } from "./types";
import { describe, expect, beforeEach, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import App from "./App";
import type { VideoCatalog } from "./services/videoService";
import { fetchVideoCatalog, searchVideos } from "./services/videoService";

vi.mock("./hooks/useTheme", () => ({
  useTheme: () => ({
    theme: "light" as const,
    resolvedTheme: "light" as const,
    setThemePreference: vi.fn(),
  }),
}));

vi.mock("./services/videoService", async (importOriginal) => {
  const actual = (await importOriginal()) as typeof import("./services/videoService");
  return {
    ...actual,
    fetchVideoCatalog: vi.fn(),
    searchVideos: vi.fn(),
  };
});

const mockFeatured: VideoSummary = {
  id: "espresso",
  title: "Top Espresso Machine Review",
  channel: "Pirados por Café",
  meta: "47K views • 2 years ago",
  channelThumbnailUrl: "https://example.com/channel.png",
  thumbnailUrl: "https://example.com/thumb.png",
};

const mockRelated: VideoSummary[] = [
  {
    id: "latte-art",
    title: "Latte Art Basics",
    channel: "Cafe Academy",
    meta: "89K views • 6 months ago",
    channelThumbnailUrl: "https://example.com/channel.png",
    thumbnailUrl: "https://example.com/thumb.png",
  },
];

const mockMore: VideoSummary[] = [
  {
    id: "grinder-setup",
    title: "Grinder Setup Tips",
    channel: "Barista Lab",
    meta: "120K views • 1 year ago",
    channelThumbnailUrl: "https://example.com/channel.png",
    thumbnailUrl: "https://example.com/thumb.png",
  },
];

const mockCatalog: VideoCatalog = {
  featured: mockFeatured,
  related: mockRelated,
  more: mockMore,
};

describe("App", () => {
  const fetchVideoCatalogMock = vi.mocked(fetchVideoCatalog);
  const searchVideosMock = vi.mocked(searchVideos);

  beforeEach(() => {
    fetchVideoCatalogMock.mockResolvedValue(mockCatalog);
    searchVideosMock.mockResolvedValue(mockRelated);
  });

  it("renders the featured catalog on first load", async () => {
    render(<App />);

    await waitFor(() => expect(fetchVideoCatalogMock).toHaveBeenCalledTimes(1));

    expect(
      await screen.findByRole("heading", { name: mockFeatured.title, level: 3 }),
    ).toBeVisible();
    expect(screen.getByText(mockFeatured.channel)).toBeVisible();
    expect(screen.getByText(mockFeatured.meta)).toBeVisible();
  });

  it("performs a search and shows results", async () => {
    render(<App />);

    const user = userEvent.setup();
    const input = await screen.findByPlaceholderText("Search");

    await user.clear(input);
    await user.type(input, "latte");
    await user.click(screen.getByRole("button", { name: "Search" }));

    await waitFor(() => expect(searchVideosMock).toHaveBeenCalledWith("latte"));

    expect(await screen.findByRole("heading", { name: /search results/i })).toBeVisible();
    expect(
      await screen.findByRole("heading", { name: mockRelated[0].title, level: 3 }),
    ).toBeVisible();
  });
});
