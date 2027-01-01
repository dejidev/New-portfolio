import { useRef } from "react";
import scan from "../Images/hero-scan.webp";
import portrait from "../Images/hero.webp";
import { intro } from "../intro";
import { gsap, MOTION_OK, useGSAP } from "../motion";

const SIZE = 0.46; // lens width, as a share of the photo's width
const REST = { x: 0.62, y: 0.46, scale: 1 }; // over one eye, so half the face stays clear

// A lens over the photo shows the face map MediaPipe draws, as used in Exam Monitor.
// hero-scan.webp is that map, made by running the model on hero.webp.
const Portrait = () => {
  const photo = useRef(null);
  const lens = useRef(null);
  const view = useRef(null);
  const spot = useRef({ ...REST });

  // The lens moves one way and the picture inside it the other, so the two photos stay lined up.
  const draw = () => {
    if (!photo.current) return;
    const { offsetWidth: width, offsetHeight: height } = photo.current;
    const { x, y, scale } = spot.current;
    const size = SIZE * width;
    const left = x * width - size / 2;
    const top = y * height - size / 2;
    lens.current.style.width = `${size}px`;
    lens.current.style.height = `${size}px`;
    lens.current.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${scale})`;
    view.current.style.transform = `translate3d(${-left}px, ${-top}px, 0)`;
  };

  const move = (to, duration) =>
    gsap.to(spot.current, {
      scale: 1,
      ...to,
      duration: window.matchMedia(MOTION_OK).matches ? duration : 0,
      ease: "power3.out",
      overwrite: true,
      onUpdate: draw,
    });

  const follow = (event) => {
    const box = photo.current.getBoundingClientRect();
    move(
      { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height },
      0.45
    );
  };

  useGSAP(() => {
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(photo.current);

    // First look: the lens opens above the face, passes down it, then settles.
    gsap.matchMedia().add(MOTION_OK, () => {
      Object.assign(spot.current, { x: 0.3, y: 0.2, scale: 0 });
      draw();
      const look = gsap.to(spot.current, {
        paused: true,
        keyframes: [
          { scale: 1, duration: 0.5, ease: "back.out(1.6)" },
          { x: 0.5, y: 0.7, duration: 1.1, ease: "sine.inOut" },
          { ...REST, duration: 0.9, ease: "power3.inOut" },
        ],
        onUpdate: draw,
      });
      // Starts once the photo is in view and has finished opening.
      const seen = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          seen.disconnect();
          intro.then(() => gsap.delayedCall(1, () => look.play()));
        },
        { threshold: 0.3 }
      );
      seen.observe(photo.current);
      return () => seen.disconnect();
    });

    return () => observer.disconnect();
  });

  return (
    <figure>
      <div
        ref={photo}
        onPointerDown={follow}
        onPointerMove={follow}
        onPointerLeave={() => move(REST, 0.9)}
        className="hero-photo relative touch-pan-y select-none overflow-hidden rounded-md bg-[#DCE6D6] md:cursor-none"
      >
        <img
          src={portrait}
          width={1000}
          height={1250}
          alt="Adetayo Ayodeji"
          draggable={false}
          className="h-auto w-full mix-blend-multiply"
        />
        <div ref={lens} aria-hidden="true" className="pointer-events-none absolute left-0 top-0">
          {/* iPhones can ignore rounded corners around a moving picture, so a clip path cuts the circle. */}
          <div
            style={{ clipPath: "circle(50%)", WebkitClipPath: "circle(50%)" }}
            className="absolute inset-0 overflow-hidden rounded-full bg-green"
          >
            <img
              ref={view}
              src={scan}
              alt=""
              draggable={false}
              style={{ width: `${100 / SIZE}%` }}
              className="h-auto max-w-none origin-top-left"
            />
          </div>
          <div className="absolute inset-0 rounded-full shadow-[0_0_0_2px_#FFE27A,0_14px_30px_-6px_rgba(21,24,20,0.5)]" />
        </div>
      </div>
      <figcaption className="hero-text mt-4 leading-snug text-muted">
        Move the lens to see the face map behind my{" "}
        <a href="#work" className="link text-ink">
          AI exam monitor
        </a>
        .
      </figcaption>
    </figure>
  );
};

export default Portrait;
