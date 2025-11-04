export type VideoSummary = {
  id: string;
  title: string;
  channel: string;
  channelId?: string;
  channelThumbnailUrl: string;
  meta: string;
  thumbnailUrl: string;
  publishedAt?: string;
  viewCount?: number;
  description?: string;
};
