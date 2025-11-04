import type { Meta, StoryObj } from "@storybook/react";

import VideoPreview from "./VideoPreview";
import type { VideoSummary } from "../types";

const baseVideo: VideoSummary = {
  id: "latte-art",
  title: "Latte Art Basics",
  channel: "Cafe Academy",
  meta: "89K views • 6 months ago",
  thumbnailUrl: "https://dummyimage.com/960x540/2ecc71/ffffff.png&text=Video+Placeholder",
  channelThumbnailUrl: "https://dummyimage.com/96x96/4a90e2/ffffff.png&text=Channel",
};

const meta: Meta<typeof VideoPreview> = {
  title: "Components/VideoPreview",
  component: VideoPreview,
  args: {
    video: baseVideo,
  },
};

export default meta;

type Story = StoryObj<typeof VideoPreview>;

export const Default: Story = {};

export const WithLongTitle: Story = {
  args: {
    video: {
      ...baseVideo,
      title:
        "Latte Art Tutorial: Master Rosettas, Tulips, and Swan Designs Even If You’re a Beginner at Home",
    },
  },
};
