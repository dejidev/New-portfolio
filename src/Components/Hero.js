import { useRef } from "react";
import { RESUME_URL } from "../data";
import { intro } from "../intro";
import { gsap, MOTION_OK, useGSAP } from "../motion";
import Portrait from "./Portrait";

const facts = [
  { value: 1000, suffix: "+", label: "people used the event platform I co-built" },
  { value: 74, suffix: "/97", label: "staged exam violations caught by my AI" },
  { value: 4.9, suffix: "/5", label: "my last result in Systems Engineering, 4.3 overall" },
];

const show = (value, target) =>
  Number.isInteger(target) ? Math.round(value).toLocaleString("en") : value.toFixed(1);

const Hero = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const numbers = gsap.utils.toArray(".count", ref.current);
        const timeline = gsap
          .timeline({ paused: true, defaults: { ease: "power4.out", duration: 1.3 } })
          .from(".hero-line", { yPercent: 115 }, 0)
          .from(".hero-photo", { clipPath: "inset(100% 0% 0% 0%)" }, 0.15)
          .from(".hero-photo > img", { scale: 1.2 }, 0.15)
          .from(".hero-rule", { scaleX: 0 }, 0.35)
          .from(".hero-text", { opacity: 0, y: 16, stagger: 0.08, duration: 0.9 }, 0.45);

        numbers.forEach((number, index) => {
          const target = facts[index].value;
          const count = { value: 0 };
          number.textContent = show(0, target);
          timeline.to(
            count,
            {
              value: target,
              duration: 1.6,
              ease: "power2.out",
              onUpdate: () => {
                number.textContent = show(count.value, target);
              },
            },
            0.65 + index * 0.12
          );
        });

        let live = true;
        intro.then(() => live && timeline.play());
        return () => {
          live = false;
          numbers.forEach((number, index) => {
            number.textContent = show(facts[index].value, facts[index].value);
          });
        };
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="home"
      ref={ref}
      className="wrap grid scroll-mt-20 items-center gap-12 pb-28 pt-8 md:min-h-[calc(100svh-4.5rem)] md:grid-cols-[1fr_minmax(0,21rem)] md:gap-14 md:pt-0 lg:grid-cols-[1fr_minmax(0,min(24rem,48vh))] lg:gap-20"
    >
      <div>
        <h1 className="-mb-[0.22em] overflow-hidden pb-[0.22em] font-serif text-[min(23vw,7rem)] leading-[0.95] tracking-[-0.03em] md:text-[min(8.6vw,7.75rem)]">
          <span className="hero-line block lg:whitespace-nowrap">Adetayo Ayodeji</span>
        </h1>
        <p className="hero-text mt-10 max-w-[40ch] text-[1.35rem] leading-snug">
          I'm a software and AI engineer. I build products{" "}
          <em className="whitespace-nowrap font-serif text-[1.14em] text-leaf">end to end</em>, from the interface to
          the AI behind it. I learn every day, and each build is better than the last.
        </p>
        <div className="hero-rule mt-8 h-px origin-left bg-ink" />
        <dl className="mt-6 grid gap-5 lg:grid-cols-3">
          {facts.map(({ value, suffix, label }) => (
            <div
              key={label}
              className="hero-text flex flex-row-reverse items-center justify-end gap-5 lg:flex-col-reverse lg:items-start lg:gap-2"
            >
              <dt className="max-w-[24ch] leading-snug text-muted">{label}</dt>
              <dd className="w-[8.5rem] shrink-0 whitespace-nowrap font-serif text-[3.5rem] leading-none tracking-[-0.03em] text-leaf lg:w-auto lg:text-[3.75rem]">
                <span className="count">{show(value, value)}</span>
                {suffix}
              </dd>
            </div>
          ))}
        </dl>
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

      <Portrait />
    </section>
  );
};

export default Hero;
