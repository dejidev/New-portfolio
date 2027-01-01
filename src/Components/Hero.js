import { useRef } from "react";
import { RESUME_URL } from "../data";
import portrait from "../Images/hero.webp";
import { gsap, MOTION_OK, useGSAP } from "../motion";

const Hero = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "power4.out", duration: 1.3 } })
          .from(".hero-line", { yPercent: 115, stagger: 0.12 }, 0.1)
          .from(".hero-rule", { scaleX: 0 }, 0.5)
          .from(".hero-photo", { clipPath: "inset(100% 0% 0% 0%)" }, 0.4)
          .from(".hero-photo img", { scale: 1.2 }, 0.4)
          .from(".hero-text", { opacity: 0, y: 16, stagger: 0.1, duration: 0.9 }, 0.8);
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="home"
      ref={ref}
      className="wrap grid scroll-mt-20 items-center gap-12 pb-28 pt-8 md:min-h-[calc(100svh-4.5rem)] md:grid-cols-[1fr_minmax(0,21rem)] md:gap-14 md:pt-0 lg:gap-20"
    >
      <div>
        <h1
          aria-label="Adetayo Ayodeji"
          className="font-serif text-[min(25vw,7.5rem)] leading-[0.92] tracking-[-0.035em] md:text-[min(12.5vw,21vh,11.5rem)]"
        >
          {/* Each line slides up from behind its own edge; the padding keeps the "y" and "j" whole. */}
          <span aria-hidden="true" className="-mb-[0.22em] block overflow-hidden pb-[0.22em]">
            <span className="hero-line block">Adetayo</span>
          </span>
          <span aria-hidden="true" className="-mb-[0.22em] block overflow-hidden pb-[0.22em]">
            <span className="hero-line block md:pl-[0.75em]">Ayodeji</span>
          </span>
        </h1>
        <div className="hero-rule mt-10 h-px origin-left bg-ink" />
        <p className="hero-text mt-7 max-w-[32ch] text-[1.35rem] leading-snug md:text-2xl md:leading-snug">
          I'm a software and AI engineer. I build products{" "}
          <em className="font-serif text-[1.14em] text-green">end to end</em>, from the interface to
          the AI behind it.
        </p>
        <div className="hero-text mt-8 flex flex-wrap gap-3">
          <a href="#work" className="button">
            See my work
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-quiet"
          >
            Read my resume
          </a>
        </div>
      </div>

      <div className="hero-photo overflow-hidden rounded-md bg-[#DCE6D6]">
        <img
          src={portrait}
          width={1000}
          height={1250}
          alt="Adetayo Ayodeji"
          className="h-auto w-full mix-blend-multiply"
        />
      </div>
    </section>
  );
};

export default Hero;
