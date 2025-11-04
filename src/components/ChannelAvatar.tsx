import { useState } from "react";

type ChannelAvatarProps = {
  name: string;
  thumbnailUrl: string;
};

const getInitial = (name: string) => {
  const trimmed = name.trim();
  if (!trimmed) {
    return "?";
  }

  const [first] = Array.from(trimmed);
  return first ? first.toUpperCase() : "?";
};

const ChannelAvatar = ({ name, thumbnailUrl }: ChannelAvatarProps) => {
  const [broken, setBroken] = useState(!thumbnailUrl);
  const initial = getInitial(name);

  return (
    <div
      className="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-border bg-card font-semibold text-copy dark:border-white/15 dark:bg-night-card dark:text-white"
      aria-hidden="true"
    >
      {!broken ? (
        <img
          src={thumbnailUrl}
          alt=""
          loading="lazy"
          onError={() => setBroken(true)}
          className="h-full w-full aspect-square object-cover"
        />
      ) : (
        <span aria-hidden="true" className="text-base tracking-wider">
          {initial}
        </span>
      )}
    </div>
  );
};

export default ChannelAvatar;
