import VideoGrid from "./VideoGrid";
import type { VideoSummary } from "../types";

type MoreVideosSectionProps = {
  videos: VideoSummary[];
  title?: string;
  emptyMessage?: string;
};

const MoreVideosSection = ({
  videos,
  title = "More Videos",
  emptyMessage,
}: MoreVideosSectionProps) => (
  <VideoGrid
    videos={videos}
    title={title}
    emptyMessage={emptyMessage}
    ariaId="more-videos-heading"
  />
);

export default MoreVideosSection;
