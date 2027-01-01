import { toggleTheme, useTheme } from "../theme";

const ThemeToggle = () => {
  const dark = useTheme() === "dark";

  return (
    <button
      type="button"
      onClick={(event) => toggleTheme(event.currentTarget)}
      aria-label="Dark mode"
      aria-pressed={dark}
      className="ml-1 grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-200 hover:bg-sage"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[1.35rem] w-[1.35rem]"
      >
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" />
          </>
        ) : (
          <path d="M20 14.2A8.2 8.2 0 119.8 4a6.6 6.6 0 0010.2 10.2z" />
        )}
      </svg>
    </button>
  );
};

export default ThemeToggle;
