import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { gsap, MOTION_OK } from "./motion";

// public/index.html sets the first theme before the page is drawn. These match it.
const KEY = "theme";
const PAGE = { light: "#ffffff", dark: "#101411" };

const root = document.documentElement;
const listeners = new Set();
const current = () => (root.classList.contains("dark") ? "dark" : "light");

const saved = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

const apply = (theme) => {
  root.classList.toggle("dark", theme === "dark");
  document.querySelector('meta[name="theme-color"]').content = PAGE[theme];
  listeners.forEach((listener) => listener());
};

// Follow the device until the visitor picks a theme here.
window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", (event) => {
  if (!saved()) apply(event.matches ? "dark" : "light");
});

export const useTheme = () =>
  useSyncExternalStore((listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, current);

// The new theme spreads in a circle from the button that was pressed.
export const toggleTheme = (button) => {
  const next = current() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage is blocked: the choice lasts until the page closes.
  }

  if (!document.startViewTransition || !window.matchMedia(MOTION_OK).matches) {
    apply(next);
    return;
  }

  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  // Colours must change at once, or the spreading picture shows them halfway.
  root.classList.add("switching");
  const change = document.startViewTransition(() => flushSync(() => apply(next)));
  change.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      )
    )
    .catch(() => {});
  change.finished.finally(() => root.classList.remove("switching"));
};


const brightness = (color) => {
  const [r, g, b] = gsap.utils.splitColor(color).map((part) => {
    const value = part / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Mixes a brand colour with white until it is clear on a dark key.
export const forDark = (color) => {
  const mix = gsap.utils.interpolate(color, "#ffffff");
  let amount = 0;
  while (amount < 1 && brightness(mix(amount)) < 0.34) amount += 0.05;
  return mix(Math.min(1, amount));
};
