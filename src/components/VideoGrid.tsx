import VideoPreview from "./VideoPreview";
import type { VideoSummary } from "../types";

type VideoGridProps = {
  videos: VideoSummary[];
  title?: string;
  emptyMessage?: string;
  ariaId: string;
};

const VideoGrid = ({ videos, title, emptyMessage, ariaId }: VideoGridProps) => (
  <section className="space-y-4 p-6" aria-labelledby={ariaId}>
    <h2
      id={ariaId}
      className="text-xs font-semibold uppercase tracking-[0.35em] text-copy-muted dark:text-white/60"
    >
      {title ?? "Videos"}
    </h2>
    {videos.length > 0 ? (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {videos.map((video) => (
          <VideoPreview key={video.id} video={video} className="h-full" />
        ))}
      </div>
    ) : emptyMessage ? (
      <p className="text-sm text-copy-muted dark:text-white/80">{emptyMessage}</p>
    ) : null}
  </section>
);

export default VideoGrid;
