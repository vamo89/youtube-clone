import type { VideoSummary } from "../types";
import VideoPreview from "./VideoPreview";

type FeaturedVideoCardProps = {
  video: VideoSummary;
};

const FeaturedVideoCard = ({ video }: FeaturedVideoCardProps) => {
  const description = video.description?.trim();

  return (
    <VideoPreview
      video={video}
      variant="featured"
      footer={<p className="text-xs text-copy-muted dark:text-white/60">{description}</p>}
    />
  );
};

export default FeaturedVideoCard;
