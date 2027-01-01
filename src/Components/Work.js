import { useRef } from "react";
import { projects } from "../data";
import { gsap, MOTION_OK, useGSAP } from "../motion";

const STACKED = `(min-width: 1024px) and (min-height: 640px)`;
const LISTED = `${MOTION_OK} and (max-width: 1023.98px), ${MOTION_OK} and (max-height: 639.98px)`;

const Card = ({ project, index }) => (
  <article
    style={{ "--card": project.color, "--card-dark": project.dark, color: project.text }}
    className="card isolate grid overflow-hidden rounded-2xl lg:h-[min(34rem,calc(100vh-11.5rem))] lg:grid-cols-[0.8fr_1.2fr]"
  >
    <div className="flex flex-col p-7 md:p-10">
      <h3 className="card-line font-serif text-[clamp(2.4rem,4vw,3.5rem)] leading-none tracking-[-0.02em]">
        {project.title}
      </h3>
      <p className="card-line mt-5 max-w-[46ch] leading-relaxed">{project.summary}</p>
      <p className="card-line mt-6 max-w-[24ch] font-serif text-2xl italic leading-tight">{project.proof}</p>
      <div className="card-line mt-auto pt-8">
        <p className="text-sm opacity-75">{project.stack}</p>
        <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-medium">
          {project.links.map(([label, url]) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="link">
              {label}
              <span className="sr-only">: {project.title}</span>
            </a>
          ))}
        </p>
      </div>
    </div>

    <div className="card-frame relative isolate ml-7 aspect-[16/11] overflow-hidden rounded-tl-xl md:ml-10 lg:ml-0 lg:mt-10 lg:aspect-auto">
      <img
        src={project.image}
        width={2000}
        height={1250}
        loading={index ? "lazy" : undefined}
        decoding="async"
        alt={`${project.title} home page`}
        className="absolute inset-0 h-full w-full object-cover object-left-top"
      />
    </div>
  </article>
);

// On large screens each card sticks near the top and the next one slides over it.
const Work = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(`${MOTION_OK} and ${STACKED}`, () => {
        const slots = gsap.utils.toArray(".slot");
        slots.slice(0, -1).forEach((slot, index) => {
          gsap.to(slot.querySelector("article"), {
            scale: 0.95,
            transformOrigin: "center top",
            ease: "none",
            scrollTrigger: {
              trigger: slots[index + 1].previousElementSibling,
              start: "top bottom",
              end: "top 96px",
              scrub: true,
            },
          });
        });
      });

      // On phones each card swings up into place as it arrives, and its picture drifts inside the frame.
      media.add(LISTED, () => {
        gsap.utils.toArray(".slot").forEach((slot, index) => {
          const card = slot.querySelector("article");
          gsap.from(card, {
            y: 90,
            scale: 0.88,
            rotation: index % 2 ? 4 : -4,
            ease: "power1.out",
            scrollTrigger: { trigger: slot, start: "top bottom", end: "top 45%", scrub: 0.6 },
          });
          gsap.from(card.querySelectorAll(".card-line"), {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.09,
            scrollTrigger: { trigger: slot, start: "top 72%", once: true },
          });
          const frame = card.querySelector(".card-frame");
          gsap.fromTo(
            frame.firstElementChild,
            { scale: 1.3 },
            {
              scale: 1,
              transformOrigin: "left top",
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom 65%", scrub: 0.6 },
            }
          );
        });
      });
    },
    { scope: ref }
  );

  // A stuck card can be hidden by later ones, so bring it back when tabbing to its links.
  const reveal = (event) => {
    if (!event.target.matches(":focus-visible") || !window.matchMedia(STACKED).matches) return;
    const start = event.currentTarget.previousElementSibling;
    window.scrollTo({ top: start.getBoundingClientRect().top + window.scrollY - 96 });
  };

  return (
    <section id="work" ref={ref} className="wrap scroll-mt-[4.5rem] overflow-hidden pt-12 lg:overflow-visible md:pt-16">
      <h2 className="heading">
        Things I've <em className="text-muted">built</em>
      </h2>
      <div className="mt-10 md:mt-14">
        {projects.map((project, index) => [
          <div key={`${project.title}-start`} aria-hidden="true" />,
          <div
            key={project.title}
            onFocus={reveal}
            style={{ "--top": `${96 + index * 12}px` }}
            className="slot mb-6 [@media(min-width:1024px)_and_(min-height:640px)]:sticky [@media(min-width:1024px)_and_(min-height:640px)]:top-[var(--top)]"
          >
            <Card project={project} index={index} />
          </div>,
        ])}
      </div>
    </section>
  );
};

export default Work;
