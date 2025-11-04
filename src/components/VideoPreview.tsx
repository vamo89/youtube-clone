import type { ReactNode } from "react";

import type { VideoSummary } from "../types";
import ChannelAvatar from "./ChannelAvatar";

type VideoPreviewProps = {
  video: VideoSummary;
  className?: string;
  ariaHiddenThumbnail?: boolean;
  variant?: "default" | "featured";
  footer?: ReactNode;
};

const VideoPreview = ({
  video,
  className = "",
  ariaHiddenThumbnail = false,
  variant = "default",
  footer,
}: VideoPreviewProps) => {
  const isFeatured = variant === "featured";

  const articleClasses = `flex flex-col ${isFeatured ? "gap-5" : "gap-4"} ${className}`;
  const cardClasses = `flex flex-col ${isFeatured ? "gap-4 p-6" : "gap-3 p-4"}`;
  const rowClasses = `flex w-full gap-4 ${isFeatured ? "items-center" : "items-start"}`;
  const infoClasses = `grid flex-1 ${isFeatured ? "gap-1" : "gap-2"}`;
  const titleClasses = `${
    isFeatured ? "text-lg font-bold" : "text-sm font-semibold"
  } uppercase tracking-wide text-copy dark:text-white`;
  const channelClasses = `${
    isFeatured ? "text-sm" : "text-xs"
  } font-medium uppercase tracking-wide text-copy-muted dark:text-white/70`;
  const metaClasses = `${isFeatured ? "text-sm" : "text-xs"} text-copy-muted dark:text-white/70`;

  return (
    <article className={articleClasses}>
      <div
        aria-hidden={ariaHiddenThumbnail}
        className="overflow-hidden rounded border-2 border-border bg-white shadow-card dark:border-white/10 dark:bg-night-card"
      >
        <figure>
          <a
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noreferrer"
            aria-label={ariaHiddenThumbnail ? undefined : `Watch ${video.title} on YouTube`}
            tabIndex={ariaHiddenThumbnail ? -1 : undefined}
            className="block"
          >
            <img
              src={video.thumbnailUrl}
              alt={ariaHiddenThumbnail ? "" : video.title}
              loading="lazy"
              className="aspect-video w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.02]"
            />
          </a>
        </figure>
        <div className={cardClasses}>
          <div className={rowClasses}>
            <ChannelAvatar name={video.channel} thumbnailUrl={video.channelThumbnailUrl} />
            <div className={infoClasses}>
              <h3 className={titleClasses}>
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-accent"
                >
                  {video.title}
                </a>
              </h3>
              <p className={channelClasses}>{video.channel}</p>
              <p className={metaClasses}>{video.meta}</p>
            </div>
            {!isFeatured ? (
              <span
                className="ml-auto cursor-pointer text-lg font-bold text-copy-muted transition hover:text-accent dark:text-white/60"
                aria-hidden="true"
              >
                ···
              </span>
            ) : null}
          </div>
          {footer ? <div className="w-full">{footer}</div> : null}
        </div>
      </div>
    </article>
  );
};

export default VideoPreview;
