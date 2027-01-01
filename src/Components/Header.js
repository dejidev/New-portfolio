import { useRef } from "react";
import { RESUME_URL } from "../data";
import { gsap, useGSAP } from "../motion";
import Mark from "./Mark";

const Header = () => {
  const progress = useRef(null);

  // A thin line that fills as the page is read.
  useGSAP(() => {
    gsap.to(progress.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    });
  });

  return (
    <header className="sticky top-0 z-30 bg-white">
      <div className="flex h-[4.5rem] items-center justify-between px-5 md:px-10">
        <a href="#home" className="flex items-center gap-3 font-serif text-2xl tracking-[-0.01em]">
          <Mark className="h-9 w-9" />
          Adetayo Ayodeji
        </a>
        <div className="flex items-center gap-2 text-sm">
          <p className="mr-4 hidden text-muted md:block">Available now</p>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-quiet hidden px-4 py-2 sm:inline-flex"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="button border-green bg-green px-4 py-2 hover:border-ink hover:bg-ink"
          >
            Hire me
          </a>
        </div>
      </div>
      <div ref={progress} aria-hidden="true" className="h-0.5 origin-left scale-x-0 bg-green" />
    </header>
  );
};

export default Header;
