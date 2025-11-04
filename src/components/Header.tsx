import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";

type HeaderProps = {
  searchTerm: string;
  onSearch: (term: string) => void;
  onSearchTermChange: (term: string) => void;
  isSearching?: boolean;
  onLogoClick: () => void;
};

const Header = ({
  searchTerm,
  onSearch,
  onSearchTermChange,
  isSearching = false,
  onLogoClick,
}: HeaderProps) => {
  const headerRef = useRef<HTMLElement | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);

  const updateHeight = useCallback(() => {
    if (headerRef.current) {
      const { height } = headerRef.current.getBoundingClientRect();
      setHeaderHeight(height);
    }
  }, []);

  useEffect(() => {
    updateHeight();

    if (typeof ResizeObserver !== "undefined" && headerRef.current) {
      const observer = new ResizeObserver(() => {
        updateHeight();
      });

      observer.observe(headerRef.current);

      return () => {
        observer.disconnect();
      };
    }

    window.addEventListener("resize", updateHeight);
    return () => {
      window.removeEventListener("resize", updateHeight);
    };
  }, [updateHeight]);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      updateHeight();
    });

    return () => {
      cancelAnimationFrame(id);
    };
  }, [isAtTop, updateHeight]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(searchTerm);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    onSearchTermChange(value);
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 border-b-4 border-border bg-card shadow-card dark:border-white/10 dark:bg-night-card"
      >
        <div
          className={`mx-auto flex w-full max-w-6xl flex-col px-6 gap-4 py-4 md:py-6 md:grid md:grid-cols-3 md:items-stretch md:gap-6`}
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <button
                type="button"
                onClick={onLogoClick}
                className="flex flex-col gap-1 text-left text-inherit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                aria-label="Go to the homepage"
              >
                <span className="text-2xl font-bold uppercase tracking-wide">
                  <span className="text-black dark:text-white">You</span>
                  <span className="text-brand">Tube</span>
                </span>
                <strong className="text-xs font-semibold uppercase tracking-[0.2em] text-copy-muted dark:text-white/70">
                  Broadcast Yourself
                </strong>
              </button>

              <button
                type="button"
                className="flex items-center justify-center rounded border border-border px-3 py-2 text-xl font-bold text-copy transition hover:bg-accent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:border-white/20 dark:text-white md:hidden"
                aria-label="Open navigation menu"
              >
                <span aria-hidden="true">≡</span>
              </button>
            </div>
          </div>

          <div className={`flex flex-col gap-3 ${isAtTop ? "md:gap-4" : "md:gap-3"}`}>
            <form
              role="search"
              aria-label="Search videos"
              onSubmit={handleSubmit}
              className="flex w-full items-center gap-3 md:max-w-2xl md:self-center"
            >
              <label htmlFor="search" className="sr-only">
                Search
              </label>
              <input
                type="search"
                id="search"
                name="search"
                placeholder="Search"
                value={searchTerm}
                onChange={handleChange}
                autoComplete="off"
                className="w-full rounded border-2 border-border bg-white px-3 py-2 text-sm text-copy shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30 dark:border-white/10 dark:bg-night-card dark:text-white"
              />
              <button
                type="submit"
                disabled={isSearching}
                className="rounded border-2 border-border bg-card px-4 py-2 text-sm font-semibold text-copy transition hover:bg-accent hover:text-white disabled:opacity-60 dark:border-white/10 dark:bg-night-card dark:text-white"
              >
                {isSearching ? "Searching…" : "Search"}
              </button>
            </form>

            {isAtTop ? (
              <nav aria-label="Primary" className="hidden md:mt-auto md:block">
                <ul className="flex flex-wrap justify-start gap-4 text-sm font-semibold text-copy dark:text-white md:justify-center">
                  <li>
                    <a href="#" className="hover:underline">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      Videos
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      Channels
                    </a>
                  </li>
                </ul>
              </nav>
            ) : null}
          </div>

          <div
            className={`hidden flex-col ${isAtTop ? "md:gap-4" : "md:gap-3"} md:flex md:items-end`}
          >
            <div className="flex flex-wrap items-center justify-start gap-2 text-sm font-medium text-accent md:justify-end">
              <a href="#" className="hover:underline">
                Create Account
              </a>
              <span className="text-copy-muted dark:text-white/70">or</span>
              <a href="#" className="hover:underline">
                Sign-in
              </a>
            </div>

            {isAtTop ? (
              <nav aria-label="Secondary" className="hidden md:mt-auto md:block">
                <ul className="flex flex-wrap justify-start gap-4 text-sm font-semibold text-copy dark:text-white md:justify-end">
                  <li>
                    <a href="#" className="hover:underline">
                      Subscriptions
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      History
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      Upload
                    </a>
                  </li>
                </ul>
              </nav>
            ) : null}
          </div>
        </div>
      </header>
      <div aria-hidden="true" style={{ height: `${headerHeight}px` }} />
    </>
  );
};

export default Header;
