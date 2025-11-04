import type { VideoSummary } from "../types";
import { featuredVideo, moreVideos, relatedFeaturedVideos } from "../data/videos";

const YT_API_BASE = "https://www.googleapis.com/youtube/v3";
const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const FORCE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === "true";
const DEFAULT_REGION = import.meta.env.VITE_YOUTUBE_REGION ?? "US";
const FALLBACK_THUMBNAIL = featuredVideo.thumbnailUrl;
const FALLBACK_CHANNEL_THUMBNAIL = featuredVideo.channelThumbnailUrl;

const numberFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const relativeFormatter = new Intl.RelativeTimeFormat("en", {
  numeric: "auto",
});

const mockCatalog = {
  featured: featuredVideo,
  related: relatedFeaturedVideos,
  more: moreVideos,
};

const mockPool: VideoSummary[] = [featuredVideo, ...relatedFeaturedVideos, ...moreVideos].filter(
  (video, index, array) => array.findIndex((item) => item.id === video.id) === index,
);

const shouldUseMockData = FORCE_MOCK_DATA || !API_KEY;

type YouTubeThumbnail = {
  url: string;
  width?: number;
  height?: number;
};

type YouTubeSnippet = {
  title: string;
  channelTitle: string;
  publishedAt: string;
  channelId?: string;
  description?: string;
  thumbnails?: Record<string, YouTubeThumbnail>;
  localized?: {
    title?: string;
    description?: string;
  };
};

type YouTubeSearchItem = {
  id: { videoId?: string };
  snippet: YouTubeSnippet;
};

type YouTubeVideoItem = {
  id: string;
  snippet: YouTubeSnippet;
  statistics?: {
    viewCount?: string;
  };
};

type YouTubeChannelItem = {
  id: string;
  snippet?: {
    thumbnails?: Record<string, YouTubeThumbnail>;
  };
};

type YouTubeListResponse<Item> = {
  items?: Item[];
};

export type VideoCatalog = {
  featured: VideoSummary;
  related: VideoSummary[];
  more: VideoSummary[];
};

const formatViewCount = (viewCount?: number) => {
  if (typeof viewCount !== "number" || Number.isNaN(viewCount)) {
    return null;
  }

  return `${numberFormatter.format(viewCount)} views`;
};

const formatRelativeDate = (publishedAt?: string) => {
  if (!publishedAt) {
    return null;
  }

  const published = new Date(publishedAt);
  if (Number.isNaN(published.valueOf())) {
    return null;
  }

  const diffMs = Date.now() - published.valueOf();
  const diffSeconds = Math.max(Math.round(diffMs / 1000), 0);

  const units: Array<{ unit: Intl.RelativeTimeFormatUnit; seconds: number }> = [
    { unit: "year", seconds: 31_536_000 },
    { unit: "month", seconds: 2_592_000 },
    { unit: "day", seconds: 86_400 },
    { unit: "hour", seconds: 3_600 },
    { unit: "minute", seconds: 60 },
  ];

  for (const { unit, seconds } of units) {
    const value = Math.floor(diffSeconds / seconds);
    if (value >= 1) {
      return relativeFormatter.format(-value, unit);
    }
  }

  return "Just now";
};

const buildMeta = (viewCount?: number, publishedAt?: string) => {
  const parts: string[] = [];
  const viewText = formatViewCount(viewCount);
  const relativeText = formatRelativeDate(publishedAt);

  if (viewText) {
    parts.push(viewText);
  }
  if (relativeText) {
    parts.push(relativeText);
  }

  return parts.join(" • ") || "YouTube";
};

const resolveThumbnailUrl = (snippet?: YouTubeSnippet) => {
  if (!snippet?.thumbnails) {
    return FALLBACK_THUMBNAIL;
  }

  const priority = ["maxres", "standard", "high", "medium", "default"] as const;

  for (const key of priority) {
    const thumb = snippet.thumbnails[key];
    if (thumb?.url) {
      return thumb.url;
    }
  }

  const firstThumb = Object.values(snippet.thumbnails)[0];
  return firstThumb?.url ?? FALLBACK_THUMBNAIL;
};

const resolveChannelThumbnail = (thumbnails?: Record<string, YouTubeThumbnail>) => {
  if (!thumbnails) {
    return FALLBACK_CHANNEL_THUMBNAIL;
  }

  const priority = ["high", "medium", "default"] as const;
  for (const key of priority) {
    const thumb = thumbnails[key];
    if (thumb?.url) {
      return thumb.url;
    }
  }

  const firstThumb = Object.values(thumbnails)[0];
  return firstThumb?.url ?? FALLBACK_CHANNEL_THUMBNAIL;
};

const toVideoSummary = (
  item: YouTubeVideoItem,
  channelThumbnails: Map<string, string>,
): VideoSummary => {
  const viewCount = item.statistics?.viewCount ? Number(item.statistics.viewCount) : undefined;
  const snippet = item.snippet;
  const title = snippet?.title ?? "Untitled Video";
  const channel = snippet?.channelTitle ?? "YouTube";
  const publishedAt = snippet?.publishedAt;
  const channelId = snippet?.channelId;
  const rawDescription = snippet?.description ?? snippet?.localized?.description ?? "";
  const description = rawDescription.trim() || undefined;
  const channelThumbnailUrl = channelId
    ? (channelThumbnails.get(channelId) ?? FALLBACK_CHANNEL_THUMBNAIL)
    : FALLBACK_CHANNEL_THUMBNAIL;

  return {
    id: item.id,
    title,
    channel,
    channelId,
    meta: buildMeta(viewCount, publishedAt),
    thumbnailUrl: resolveThumbnailUrl(snippet),
    channelThumbnailUrl,
    publishedAt,
    viewCount,
    description,
  };
};

const fetchJson = async <Item>(
  endpoint: string,
  params: Record<string, string>,
): Promise<YouTubeListResponse<Item>> => {
  const url = new URL(`${YT_API_BASE}/${endpoint}`);
  const searchParams = new URLSearchParams({
    ...params,
    key: API_KEY ?? "",
  });

  url.search = searchParams.toString();

  const response = await fetch(url.toString());

  if (!response.ok) {
    const message = await response.text();
    throw new Error(
      `YouTube API request failed for ${endpoint} with status ${response.status}: ${message}`,
    );
  }

  return response.json();
};

const fetchChannelThumbnails = async (channelIds: string[]): Promise<Map<string, string>> => {
  const uniqueIds = Array.from(new Set(channelIds)).filter(Boolean);

  if (uniqueIds.length === 0) {
    return new Map();
  }

  try {
    const data = await fetchJson<YouTubeChannelItem>("channels", {
      id: uniqueIds.join(","),
      part: "snippet",
    });

    const map = new Map<string, string>();
    for (const item of data.items ?? []) {
      if (item.id) {
        map.set(item.id, resolveChannelThumbnail(item.snippet?.thumbnails));
      }
    }

    return map;
  } catch (error) {
    console.error(
      "Falling back to placeholder channel thumbnails due to YouTube API error.",
      error,
    );
    const map = new Map<string, string>();
    for (const id of uniqueIds) {
      map.set(id, FALLBACK_CHANNEL_THUMBNAIL);
    }
    return map;
  }
};

const attachChannelThumbnails = async (items: YouTubeVideoItem[]): Promise<VideoSummary[]> => {
  const channelIds = items
    .map((item) => item.snippet?.channelId ?? "")
    .filter((id): id is string => Boolean(id));

  const channelThumbs = await fetchChannelThumbnails(channelIds);

  return items.map((item) => toVideoSummary(item, channelThumbs));
};

const fetchMostPopularVideos = async (maxResults = 10): Promise<VideoSummary[]> => {
  if (shouldUseMockData) {
    return mockPool.slice(0, maxResults);
  }

  const data = await fetchJson<YouTubeVideoItem>("videos", {
    chart: "mostPopular",
    maxResults: String(maxResults),
    part: "snippet,statistics",
    regionCode: DEFAULT_REGION,
  });

  const items = data.items ?? [];

  if (items.length === 0) {
    return mockPool.slice(0, maxResults);
  }

  return attachChannelThumbnails(items);
};

const fetchVideosByIds = async (ids: string[]): Promise<Map<string, VideoSummary>> => {
  if (ids.length === 0) {
    return new Map();
  }

  if (shouldUseMockData) {
    const map = new Map<string, VideoSummary>();

    for (const video of mockPool) {
      if (ids.includes(video.id)) {
        map.set(video.id, video);
      }
    }

    return map;
  }

  const data = await fetchJson<YouTubeVideoItem>("videos", {
    id: ids.join(","),
    part: "snippet,statistics",
  });
  const summaries = await attachChannelThumbnails(data.items ?? []);
  const map = new Map<string, VideoSummary>();

  for (const summary of summaries) {
    map.set(summary.id, summary);
  }

  return map;
};

const searchMockVideos = (query: string, maxResults: number): VideoSummary[] => {
  const normalized = query.toLowerCase();

  return mockPool
    .filter((video) => video.title.toLowerCase().includes(normalized))
    .slice(0, maxResults);
};

export const fetchVideoCatalog = async (): Promise<VideoCatalog> => {
  if (shouldUseMockData) {
    return mockCatalog;
  }

  try {
    const videos = await fetchMostPopularVideos(10);

    if (videos.length === 0) {
      return mockCatalog;
    }

    const [featured, ...rest] = videos;

    return {
      featured,
      related: rest.slice(0, 3),
      more: rest.slice(0, 8),
    };
  } catch (error) {
    console.error("Falling back to mock catalog due to YouTube API error.", error);
    return mockCatalog;
  }
};

export const searchVideos = async (query: string, maxResults = 8): Promise<VideoSummary[]> => {
  if (!query.trim()) {
    return [];
  }

  if (shouldUseMockData) {
    return searchMockVideos(query, maxResults);
  }

  try {
    const searchData = await fetchJson<YouTubeSearchItem>("search", {
      part: "snippet",
      type: "video",
      q: query,
      maxResults: String(maxResults),
      regionCode: DEFAULT_REGION,
    });

    const videoIds = (searchData.items ?? [])
      .map((item) => item.id.videoId)
      .filter((id): id is string => Boolean(id));

    if (videoIds.length === 0) {
      return [];
    }

    const videosMap = await fetchVideosByIds(videoIds);

    return videoIds
      .map((id) => videosMap.get(id))
      .filter((video): video is VideoSummary => Boolean(video));
  } catch (error) {
    console.error("Falling back to mock search due to YouTube API error.", error);
    return searchMockVideos(query, maxResults);
  }
};
