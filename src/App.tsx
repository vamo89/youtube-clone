import { useCallback, useEffect, useState } from "react";

import FeaturedSection from "./components/FeaturedSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MoreVideosSection from "./components/MoreVideosSection";
import SearchResultsSection from "./components/SearchResultsSection";
import { fetchVideoCatalog, searchVideos } from "./services/videoService";
import { useTheme } from "./hooks/useTheme";
import type { VideoCatalog } from "./services/videoService";
import type { VideoSummary } from "./types";

const App = () => {
  const { theme, setThemePreference } = useTheme();
  const [catalog, setCatalog] = useState<VideoCatalog | null>(null);
  const [isCatalogLoading, setIsCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<VideoSummary[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchNotice, setSearchNotice] = useState<string | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    const loadCatalog = async () => {
      try {
        const loaded = await fetchVideoCatalog();
        setCatalog(loaded);
      } catch (error) {
        console.error(error);
        setCatalogError("Unable to load videos right now. Please try again later.");
      } finally {
        setIsCatalogLoading(false);
      }
    };

    void loadCatalog();
  }, []);

  const updateSearchParam = useCallback((value: string) => {
    const url = new URL(window.location.href);
    if (value) {
      url.searchParams.set("q", value);
    } else {
      url.searchParams.delete("q");
    }

    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchResults(null);
    setSearchNotice(null);
    setSearchError(null);
    setIsSearching(false);
    updateSearchParam("");
  }, [updateSearchParam]);

  const handleLogoClick = useCallback(() => {
    window.location.assign("/");
  }, []);

  const performSearch = useCallback(
    async (term: string, { updateUrl = true }: { updateUrl?: boolean } = {}) => {
      const trimmed = term.trim();

      if (!trimmed) {
        clearSearch();
        return;
      }

      if (updateUrl) {
        updateSearchParam(trimmed);
      }

      setIsSearching(true);
      setSearchNotice(null);
      setSearchError(null);

      try {
        const results = await searchVideos(trimmed);
        setSearchResults(results);
        setSearchNotice(
          results.length > 0
            ? `Showing results for "${trimmed}".`
            : `No videos found for "${trimmed}".`,
        );
      } catch (error) {
        console.error(error);
        setSearchError("Something went wrong while searching. Please try again.");
      } finally {
        setIsSearching(false);
      }
    },
    [clearSearch, updateSearchParam],
  );

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    void performSearch(term);
  };

  const handleSearchTermChange = (term: string) => {
    setSearchTerm(term);
    if (!term.trim()) {
      clearSearch();
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q");

    if (initialQuery) {
      setSearchTerm(initialQuery);
      void performSearch(initialQuery, { updateUrl: false });
    }
  }, [performSearch]);

  const featured = catalog?.featured ?? null;
  const related = catalog?.related ?? [];
  const more = catalog?.more ?? [];

  const searchActive = searchResults !== null;
  const searchVideosToShow = searchResults ?? [];
  const searchEmptyMessage =
    searchActive && searchVideosToShow.length === 0
      ? (searchNotice ?? "No videos found.")
      : undefined;

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        searchTerm={searchTerm}
        onSearch={handleSearch}
        onSearchTermChange={handleSearchTermChange}
        isSearching={isSearching}
        onLogoClick={handleLogoClick}
      />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-10 lg:px-6">
        {searchError ? (
          <p
            className="rounded border-2 border-brand bg-card px-4 py-2 text-sm font-semibold text-brand shadow-card dark:border-white/30 dark:bg-night-card dark:text-white"
            role="alert"
          >
            {searchError}
          </p>
        ) : null}
        {searchNotice && !searchError ? (
          <p
            className="rounded border border-border bg-card px-4 py-2 text-sm font-medium text-copy shadow-card dark:border-white/10 dark:bg-night-card dark:text-white"
            role="status"
            aria-live="polite"
          >
            {searchNotice}
          </p>
        ) : null}
        {isCatalogLoading ? (
          <section
            className="flex min-h-[200px] items-center justify-center p-10"
            aria-live="polite"
          >
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-copy-muted dark:text-white/70">
              Loading videos...
            </p>
          </section>
        ) : searchActive ? (
          <SearchResultsSection videos={searchVideosToShow} emptyMessage={searchEmptyMessage} />
        ) : featured ? (
          <>
            <FeaturedSection featured={featured} related={related} />
            <MoreVideosSection videos={more} title="More Videos" />
          </>
        ) : (
          <section
            className="flex min-h-[200px] items-center justify-center p-10"
            aria-live="polite"
          >
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-copy-muted dark:text-white/70">
              {catalogError ?? "No videos available."}
            </p>
          </section>
        )}
      </main>
      <Footer theme={theme} onThemeChange={setThemePreference} />
    </div>
  );
};

export default App;
