import type { Meta, StoryObj } from "@storybook/react";

import FeaturedSection from "./FeaturedSection";
import type { VideoSummary } from "../types";

const featured: VideoSummary = {
  id: "featured-espresso",
  title: "Top Espresso Machine Review",
  channel: "Pirados por Café",
  meta: "47K views • 2 years ago",
  thumbnailUrl: "https://dummyimage.com/960x540/2ecc71/ffffff.png&text=Video+Placeholder",
  channelThumbnailUrl: "https://dummyimage.com/96x96/4a90e2/ffffff.png&text=Channel",
};

const related: VideoSummary[] = [
  {
    id: "latte-art",
    title: "Latte Art Basics",
    channel: "Cafe Academy",
    meta: "89K views • 6 months ago",
    thumbnailUrl: "https://dummyimage.com/960x540/2ecc71/ffffff.png&text=Video+Placeholder",
    channelThumbnailUrl: "https://dummyimage.com/96x96/4a90e2/ffffff.png&text=Channel",
  },
  {
    id: "grinder-tips",
    title: "Grinder Setup Tips",
    channel: "Barista Lab",
    meta: "120K views • 1 year ago",
    thumbnailUrl: "https://dummyimage.com/960x540/2ecc71/ffffff.png&text=Video+Placeholder",
    channelThumbnailUrl: "https://dummyimage.com/96x96/4a90e2/ffffff.png&text=Channel",
  },
  {
    id: "beans-101",
    title: "Choosing Beans 101",
    channel: "Morning Roast",
    meta: "56K views • 3 weeks ago",
    thumbnailUrl: "https://dummyimage.com/960x540/2ecc71/ffffff.png&text=Video+Placeholder",
    channelThumbnailUrl: "https://dummyimage.com/96x96/4a90e2/ffffff.png&text=Channel",
  },
];

const meta: Meta<typeof FeaturedSection> = {
  title: "Sections/FeaturedSection",
  component: FeaturedSection,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    featured,
    related,
  },
};

export default meta;

type Story = StoryObj<typeof FeaturedSection>;

export const Default: Story = {};
