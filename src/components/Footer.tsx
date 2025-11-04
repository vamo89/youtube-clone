type FooterProps = {
  theme: "light" | "dark" | "system";
  onThemeChange: (theme: "light" | "dark" | "system") => void;
};

const Footer = ({ theme, onThemeChange }: FooterProps) => (
  <footer className="mt-12 border-t-4 border-border bg-card p-6 shadow-card dark:border-white/10 dark:bg-night-card">
    <fieldset
      className="mx-auto flex w-full max-w-md flex-wrap items-center justify-center gap-3 text-sm font-semibold text-copy dark:text-white"
      aria-label="Theme preference"
    >
      <legend className="sr-only">Theme preference</legend>
      <div className="flex overflow-hidden rounded-full border-2 border-border bg-card shadow-card dark:border-white/10 dark:bg-night-card">
        {[
          { value: "system" as const, label: "System", icon: "🖥️" },
          { value: "light" as const, label: "Light", icon: "☀️" },
          { value: "dark" as const, label: "Dark", icon: "🌙" },
        ].map(({ value, label, icon }) => {
          const active = theme === value;
          return (
            <label
              key={value}
              className={`flex cursor-pointer items-center gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                active ? "bg-accent text-white" : "text-copy hover:bg-accent/15 dark:text-white"
              }`}
            >
              <input
                type="radio"
                name="color-theme"
                value={value}
                checked={theme === value}
                onChange={() => onThemeChange(value)}
                className="sr-only"
              />
              <span aria-hidden="true">{icon}</span>
              <span>{label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  </footer>
);

export default Footer;
