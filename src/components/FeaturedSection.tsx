import type { VideoSummary } from "../types";
import FeaturedVideoCard from "./FeaturedVideoCard";
import VideoPreview from "./VideoPreview";

type FeaturedSectionProps = {
  featured: VideoSummary;
  related: VideoSummary[];
};

const FeaturedSection = ({ featured, related }: FeaturedSectionProps) => (
  <section aria-labelledby="featured-heading" className="space-y-6">
    <h2
      id="featured-heading"
      className="text-xs font-semibold uppercase tracking-[0.35em] text-copy-muted dark:text-white/60"
    >
      Featured
    </h2>
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <FeaturedVideoCard video={featured} />
      <aside aria-label="Related featured videos" className="space-y-4">
        {related.map((video) => (
          <VideoPreview key={video.id} video={video} />
        ))}
      </aside>
    </div>
  </section>
);

export default FeaturedSection;
