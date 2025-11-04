import VideoGrid from "./VideoGrid";
import type { VideoSummary } from "../types";

type SearchResultsSectionProps = {
  videos: VideoSummary[];
  emptyMessage?: string;
};

const SearchResultsSection = ({ videos, emptyMessage }: SearchResultsSectionProps) => (
  <VideoGrid
    videos={videos}
    emptyMessage={emptyMessage}
    ariaId="search-results-heading"
    title="Search Results"
  />
);

export default SearchResultsSection;
