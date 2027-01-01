import { useEffect, useRef } from "react";
import { RESUME_URL } from "../data";
import { gsap, MOTION_OK, useGSAP } from "../motion";
import { Icon, newTab, profiles, sections, useCurrentSection } from "../nav";
import Mark from "./Mark";

const lock = (on) => {
  document.documentElement.style.overflow = on ? "hidden" : "";
};

// The phone sidebar. Its links are keys, like the keyboard in the skills section.
const Menu = () => {
  const dialog = useRef(null);
  const moving = useRef(null);
  const current = useCurrentSection();
  const { contextSafe } = useGSAP({ scope: dialog });

  useEffect(() => () => lock(false), []);

  const open = contextSafe(() => {
    dialog.current.showModal();
    lock(true);
    if (!window.matchMedia(MOTION_OK).matches) return;
    moving.current?.kill();
    moving.current = gsap
      .timeline({ paused: true })
      .fromTo(".menu-scrim", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "sine.out" }, 0)
      .fromTo(".menu-panel", { xPercent: 101 }, { xPercent: 0, duration: 0.7, ease: "power2.inOut" }, 0)
      .fromTo(
        ".menu-row",
        { x: 44, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.06 },
        0.3
      );
    // One frame for the phone to draw the panel, so the slide starts cleanly.
    requestAnimationFrame(() => moving.current.play());
  });

  // "after" runs once the panel has left, so nothing moves behind it.
  const close = contextSafe((after) => {
    const finish = () => {
      dialog.current.close();
      lock(false);
      if (typeof after === "function") after();
    };
    if (!window.matchMedia(MOTION_OK).matches) {
      finish();
      return;
    }
    moving.current?.kill();
    moving.current = gsap
      .timeline({ onComplete: finish })
      .to(".menu-panel", { xPercent: 101, duration: 0.55, ease: "power2.inOut" }, 0)
      .to(".menu-scrim", { opacity: 0, duration: 0.5, ease: "sine.inOut" }, 0.05);
  });

  const visit = (event) => {
    event.preventDefault();
    const href = event.currentTarget.getAttribute("href");
    close(() => {
      window.history.pushState(null, "", href);
      document.querySelector(href).scrollIntoView();
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sage md:hidden"
      >
        <Icon>
          <path d="M4 8.5h16M10 15.5h10" />
        </Icon>
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => lock(false)}
        className="m-0 h-full max-h-full w-full max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
      >
        <div className="menu-scrim absolute inset-0 bg-black/60" onClick={close} />
        <div className="menu-panel will-change-transform absolute inset-y-0 right-0 flex w-[min(86vw,22rem)] flex-col overflow-y-auto overflow-x-hidden rounded-l-[2rem] bg-green px-6 pb-8 text-white">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
            <span className="flex items-center gap-3 font-serif text-2xl tracking-[-0.01em]">
              <Mark className="h-9 w-9" />
              dejidev
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="-mr-1 grid h-11 w-11 place-items-center rounded-xl bg-white/20"
            >
              <Icon>
                <path d="M6 6l12 12M18 6L6 18" />
              </Icon>
            </button>
          </div>

          <nav aria-label="Main" className="my-auto py-6">
            <ul className="space-y-4">
              {sections.map((item) => {
                const active = item.href === current;
                return (
                  <li key={item.label} className="menu-row">
                    <a
                      href={item.href}
                      onClick={visit}
                      aria-current={active ? "true" : undefined}
                      className="group flex items-center gap-5"
                    >
                      <span
                        className={`grid h-12 w-12 place-items-center light rounded-xl transition-[transform,box-shadow] duration-100 group-active:translate-y-1 group-active:shadow-none ${
                          active
                            ? "translate-y-1 bg-[#FFE27A] shadow-[0_1px_0_#C9A72E]"
                            : "bg-white shadow-[0_5px_0_#0F3F2A]"
                        }`}
                      >
                        <Icon>{item.icon}</Icon>
                      </span>
                      <span
                        className={`font-serif text-[2.5rem] leading-none tracking-[-0.02em] ${
                          active ? "italic text-[#FFE27A]" : ""
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="menu-row flex items-center gap-2 border-t border-white/25 pt-6">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button light mr-auto border-white bg-white px-5 py-2.5 text-ink"
            >
              Resume
            </a>
            {profiles.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                {...newTab(item.href)}
                className="grid h-11 w-11 place-items-center rounded-xl bg-white/20"
              >
                <Icon>{item.icon}</Icon>
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
};

export default Menu;
