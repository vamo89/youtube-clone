import type { Meta, StoryObj } from "@storybook/react";

import FeaturedVideoCard from "./FeaturedVideoCard";
import type { VideoSummary } from "../types";

const baseVideo: VideoSummary = {
  id: "featured-espresso",
  title: "Top Espresso Machine Review",
  channel: "Pirados por Café",
  meta: "47K views • 2 years ago",
  thumbnailUrl: "https://dummyimage.com/960x540/2ecc71/ffffff.png&text=Video+Placeholder",
  channelThumbnailUrl: "https://dummyimage.com/96x96/4a90e2/ffffff.png&text=Channel",
};

const meta: Meta<typeof FeaturedVideoCard> = {
  title: "Components/FeaturedVideoCard",
  component: FeaturedVideoCard,
  args: {
    video: baseVideo,
  },
};

export default meta;

type Story = StoryObj<typeof FeaturedVideoCard>;

export const Default: Story = {};

export const LongTitle: Story = {
  args: {
    video: {
      ...baseVideo,
      title:
        "Exploring 10 Espresso Machines You Can Actually Afford in 2025 (Complete Buyer’s Guide)",
    },
  },
};
