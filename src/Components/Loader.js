import { useRef, useState } from "react";
import { endIntro } from "../intro";
import { gsap, MOTION_OK, useGSAP } from "../motion";
import { parts, Pieces, TILE } from "./Mark";

const SIZE = 208; // the logo's width on the loading screen

// Never hold the page back for long, even if the fonts are slow.
const fontsReady = () =>
  Promise.race([
    Promise.all(
      ['1em "Libre Caslon Condensed"', 'italic 1em "Libre Caslon Condensed"', '1em "Host Grotesk Variable"'].map(
        (font) => document.fonts.load(font)
      )
    ).catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 3500)),
  ]);

// The logo's three parts come together, then the whole screen folds into the logo in the header.
const Loader = () => {
  const screen = useRef(null);
  const logo = useRef(null);
  const [done, setDone] = useState(() => !window.matchMedia(MOTION_OK).matches);

  useGSAP((context, contextSafe) => {
    if (done) {
      endIntro();
      return undefined;
    }
    let live = true;
    const fonts = fontsReady();
    const name = document.querySelector(".brand-name");
    gsap.set(name, { x: -14, opacity: 0 });

    const leave = contextSafe(() => {
      const from = screen.current.getBoundingClientRect();
      const to = document.getElementById("brand-mark").getBoundingClientRect();
      const inset = [to.top, from.width - to.right, from.height - to.bottom, to.left];
      const move = { duration: 1.05, ease: "expo.inOut" };
      gsap
        .timeline({ onComplete: () => setDone(true) })
        .fromTo(
          screen.current,
          { clipPath: "inset(0px 0px 0px 0px round 0px)" },
          { clipPath: `inset(${inset.map((n) => `${n}px`).join(" ")} round ${to.width / 4}px)`, ...move },
          0
        )
        .to(
          logo.current,
          {
            x: to.left + to.width / 2 - from.width / 2,
            y: to.top + to.height / 2 - from.height / 2,
            scale: to.width / SIZE,
            ...move,
          },
          0
        )
        // The soft screen and green logo become the green tile and white logo as they shrink.
        .to(screen.current, { backgroundColor: TILE, duration: 0.45, ease: "sine.inOut" }, 0.4)
        .to(logo.current, { color: "#fff", duration: 0.45, ease: "sine.inOut" }, 0.4)
        .call(endIntro, null, 0.5)
        .to(name, { x: 0, opacity: 1, duration: 0.6, ease: "power3.out", clearProps: "all" }, 0.85);
    });

    gsap
      .timeline({ onComplete: () => fonts.then(() => live && leave()) })
      .set(logo.current, { opacity: 1 })
      .from(
        ".mark-piece",
        {
          x: (index) => parts[index].from.x,
          y: (index) => parts[index].from.y,
          opacity: 0,
          duration: 1.1,
          ease: "power4.inOut",
          stagger: 0.09,
        },
        0
      )
      .fromTo(
        ".mark-piece",
        { strokeDasharray: "1 1", strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.1, ease: "power3.inOut", stagger: 0.09 },
        0.1
      )
      .from(".mark-whole", { rotation: -200, svgOrigin: "12 14", duration: 1.5, ease: "power4.inOut" }, 0)
      // The parts click into place.
      .to(logo.current, { scale: 1.09, duration: 0.14, ease: "power2.out" }, 1.38)
      .to(logo.current, { scale: 1, duration: 0.4, ease: "back.out(3)" }, 1.52);

    return () => {
      live = false;
    };
  }, { scope: screen });

  if (done) return null;
  return (
    <div
      ref={screen}
      aria-hidden="true"
      className="fixed inset-0 z-50 grid bg-sage place-items-center overflow-hidden"
    >
      <svg
        ref={logo}
        viewBox="0 0 64 64"
        width={SIZE}
        height={SIZE}
        className="overflow-visible text-leaf opacity-0"
      >
        <Pieces />
      </svg>
    </div>
  );
};

export default Loader;
