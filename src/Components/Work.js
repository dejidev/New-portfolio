import { useRef } from "react";
import { projects } from "../data";
import { gsap, MOTION_OK, useGSAP } from "../motion";

const STACKED = `(min-width: 1024px) and (min-height: 640px)`;

const Milestones = ({ done, total }) => (
  <div className="flex h-full flex-col justify-center p-7 md:p-12">
    <p className="font-serif text-[clamp(5rem,11vw,9rem)] leading-none tracking-[-0.03em] text-green">
      {done}
      <span className="text-ink/25">/{total}</span>
    </p>
    <p className="mt-3 text-lg">backend milestones built</p>
    <div aria-hidden="true" className="mt-8 grid grid-cols-10 gap-2">
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={`aspect-square rounded-[4px] ${index < done ? "bg-green" : "bg-ink/10"}`}
        />
      ))}
    </div>
  </div>
);

const Card = ({ project, index }) => (
  <article
    style={{ backgroundColor: project.color, color: project.text }}
    className="grid overflow-hidden rounded-2xl lg:h-[min(34rem,calc(100vh-11.5rem))] lg:grid-cols-[0.8fr_1.2fr]"
  >
    <div className="flex flex-col p-7 md:p-10">
      <h3 className="font-serif text-[clamp(2.4rem,4vw,3.5rem)] leading-none tracking-[-0.02em]">
        {project.title}
      </h3>
      <p className="mt-5 max-w-[46ch] leading-relaxed">{project.summary}</p>
      <p className="mt-6 max-w-[24ch] font-serif text-2xl italic leading-tight">{project.proof}</p>
      <div className="mt-auto pt-8">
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

    {project.image ? (
      <div className="relative ml-7 aspect-[16/11] overflow-hidden rounded-tl-xl md:ml-10 lg:ml-0 lg:mt-10 lg:aspect-auto">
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
    ) : (
      <Milestones {...project.milestones} />
    )}
  </article>
);

// On large screens each card sticks near the top and the next one slides over it.
const Work = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(`${MOTION_OK} and ${STACKED}`, () => {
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
    <section id="work" ref={ref} className="wrap scroll-mt-[4.5rem] pt-12 md:pt-16">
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
