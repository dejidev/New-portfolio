import { useEffect, useState } from "react";
import { EMAIL, socials } from "../data";

const profile = (name) => socials.find((social) => social.name === name).url;

const items = [
  { label: "Home", href: "#home", icon: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /> },
  {
    label: "Work",
    href: "#work",
    icon: <path d="M3 6.5A1.5 1.5 0 014.5 5H9l2 2.5h8.5A1.5 1.5 0 0121 9v9a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 18z" />,
  },
  {
    label: "About",
    href: "#about",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6" />
      </>
    ),
  },
  {
    label: "Skills",
    href: "#stack",
    icon: <path d="M12 4l9 4.5-9 4.5-9-4.5zM3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" />,
  },
  {
    label: "Contact",
    href: "#contact",
    icon: <path d="M4 5.5h16v11H11l-4.5 3.5v-3.5H4z" />,
  },
  { divider: true },
  {
    label: "GitHub",
    href: profile("GitHub"),
    icon: <path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5" />,
  },
  {
    label: "LinkedIn",
    href: profile("LinkedIn"),
    icon: <path d="M5.5 10v9M5.5 5.5v.01M10.5 19v-9M10.5 14c0-2.5 1.5-4 4-4s4 1.5 4 4v5" />,
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    icon: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
        <path d="M3.5 7l8.5 6 8.5-6" />
      </>
    ),
  },
];

const Dock = () => {
  const [current, setCurrent] = useState("home");

  // Mark the section crossing the middle of the window.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Main"
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-0.5 sm:gap-1 rounded-2xl border border-line bg-white p-1.5 shadow-[0_10px_30px_-8px_rgba(21,24,20,0.25)]"
    >
      {items.map((item) => {
        if (item.divider) return <span key="divider" className="mx-1 my-2 w-px bg-line" />;
        const active = item.href === `#${current}`;
        const external = item.href.startsWith("http");
        return (
          <a
            key={item.label}
            href={item.href}
            aria-label={item.label}
            aria-current={active ? "true" : undefined}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className={`group relative grid h-10 w-9 place-items-center rounded-xl transition-[transform,background-color,color] duration-200 motion-safe:hover:-translate-y-1.5 sm:h-11 sm:w-11 ${
              active ? "bg-green text-white" : "hover:bg-sage"
            }`}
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
              {item.icon}
            </svg>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full mb-3 rounded-lg bg-ink px-2.5 py-1 text-sm text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {item.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
};

export default Dock;
