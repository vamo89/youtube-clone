import type { VideoSummary } from "../types";

const PLACEHOLDER_THUMB = "https://dummyimage.com/640x360/2ecc71/ffffff.png&text=Video+Placeholder";
const PLACEHOLDER_AVATAR = "https://dummyimage.com/96x96/4a90e2/ffffff.png&text=Channel";

export const featuredVideo: VideoSummary = {
  id: "featured-espresso",
  title: "Top Espresso Machine Review",
  channel: "Pirados por Café",
  meta: "47K views \u2022 2 years ago",
  channelThumbnailUrl: PLACEHOLDER_AVATAR,
  thumbnailUrl: PLACEHOLDER_THUMB,
  description:
    "Explore our roundup of espresso machines, from entry-level workhorses to café-worthy upgrades, with tips to dial in the perfect shot at home.",
};

export const relatedFeaturedVideos: VideoSummary[] = [
  {
    id: "latte-art",
    title: "Latte Art Basics",
    channel: "Cafe Academy",
    meta: "89K views \u2022 6 months ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
  {
    id: "grinder-tips",
    title: "Grinder Setup Tips",
    channel: "Barista Lab",
    meta: "120K views \u2022 1 year ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
  {
    id: "choosing-beans",
    title: "Choosing Beans 101",
    channel: "Morning Roast",
    meta: "56K views \u2022 3 weeks ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
];

export const moreVideos: VideoSummary[] = [
  {
    id: "cold-brew",
    title: "Cold Brew Essentials",
    channel: "Chill Beans",
    meta: "32K views \u2022 4 months ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
  {
    id: "morning-pour-over",
    title: "Morning Pour Over",
    channel: "Sunrise Cafe",
    meta: "210K views \u2022 1 year ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
  {
    id: "roasting-basics",
    title: "Roasting Basics",
    channel: "Bean Lab",
    meta: "98K views \u2022 8 months ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
  {
    id: "milk-frothing",
    title: "Milk Frothing Tricks",
    channel: "Foam Masters",
    meta: "64K views \u2022 2 weeks ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
  {
    id: "single-serve",
    title: "Single Serve Hacks",
    channel: "Everyday Beans",
    meta: "12K views \u2022 3 days ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
  {
    id: "mocha-remix",
    title: "Mocha Recipe Remix",
    channel: "Sweet Shots",
    meta: "180K views \u2022 9 months ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
  {
    id: "travel-cafe",
    title: "Travel Cafe Tour",
    channel: "City Sips",
    meta: "305K views \u2022 11 months ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
  {
    id: "decaf-right",
    title: "Decaf Done Right",
    channel: "Night Owl Brew",
    meta: "45K views \u2022 5 months ago",
    channelThumbnailUrl: PLACEHOLDER_AVATAR,
    thumbnailUrl: PLACEHOLDER_THUMB,
  },
];
