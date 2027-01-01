import { useRef } from "react";
import examMonitor from "../Images/exam-monitor.webp";
import portrait from "../Images/portrait.webp";
import wood from "../Images/wood.webp";
import { CAN_DRAG, Draggable, gsap, MOTION_OK, useGSAP } from "../motion";

const shadow = "shadow-[0_2px_4px_rgba(0,0,0,0.18),0_14px_28px_-8px_rgba(0,0,0,0.4)]";

// Anything loose on the desk. It can be dragged on computers.
const Piece = ({ className, children }) => (
  <div className={`piece relative lg:absolute ${className}`}>{children}</div>
);

const Profile = () => (
  <div
    className={`relative w-full rotate-1 bg-[#FFFEFA] p-7 text-ink md:p-9 lg:absolute lg:right-[5%] lg:top-[6%] lg:w-[45%] ${shadow}`}
  >
    <h3 className="font-serif text-4xl tracking-[-0.02em]">Nice to meet you.</h3>
    <div className="mt-4 space-y-3 leading-relaxed">
      <p>
        I started on the frontend, and now I build the whole product: the interface, the server
        behind it, and the AI when it earns its place.
      </p>
      <p>
        My final year project taught one ordinary computer to help watch over an exam hall. Now I'm
        building AI Recruiter, my own startup.
      </p>
    </div>
    <dl className="mt-6 grid grid-cols-[5.5rem_1fr] gap-y-2 border-t border-dashed border-ink/25 pt-5">
      <dt className="text-muted">Studied</dt>
      <dd>BSc Systems Engineering, University of Lagos, 2026 (4.3 out of 5)</dd>
      <dt className="text-muted">Open to</dt>
      <dd>Software and AI/ML engineering roles: remote, hybrid or on-site</dd>
      <dt className="text-muted">Available</dt>
      <dd className="font-semibold text-green">Right now</dd>
    </dl>
    <p aria-hidden="true" className="mt-5 -rotate-3 font-serif text-4xl italic text-green">
      Adetayo
    </p>
  </div>
);

const Badge = () => (
  <div className={`w-[17.5rem] overflow-hidden rounded-xl bg-white text-ink ${shadow}`}>
    <div className="flex justify-center bg-green py-2.5">
      <span className="h-2 w-14 rounded-full bg-black/35" />
    </div>
    <div className="flex gap-4 p-4">
      <img
        src={portrait}
        alt=""
        draggable="false"
        className="h-28 w-[5.6rem] rounded-md object-cover"
      />
      <div>
        <p className="font-serif text-[1.7rem] leading-[1.05]">
          Adetayo
          <br />
          Ayodeji
        </p>
        <p className="mt-2 text-sm leading-snug text-muted">
          Software and AI engineer
        </p>
      </div>
    </div>
  </div>
);

const Sticky = () => (
  <div className={`w-44 bg-[#FFE27A] p-4 text-ink ${shadow}`}>
    <p className="font-serif text-5xl leading-none tracking-[-0.03em]">1,000+</p>
    <p className="mt-3 text-sm leading-snug">
      people used the event platform I co-built, over three live days
    </p>
  </div>
);

const Polaroid = () => (
  <div className={`w-60 bg-white p-3 pb-4 text-ink ${shadow}`}>
    <img
      src={examMonitor}
      alt=""
      draggable="false"
      loading="lazy"
      className="aspect-[5/4] w-full object-cover object-left-bottom"
    />
    <p className="mt-3 text-center font-serif text-xl italic leading-none">Exam Monitor, 2026</p>
  </div>
);

const Coffee = () => (
  <svg
    viewBox="0 0 200 170"
    aria-hidden="true"
    className="w-44 drop-shadow-[0_12px_12px_rgba(0,0,0,0.45)]"
  >
    <rect x="138" y="70" width="54" height="26" rx="13" fill="#F1ECE2" />
    <circle cx="85" cy="85" r="72" fill="#F7F3EA" />
    <circle cx="85" cy="85" r="60" fill="#D9D0C0" />
    <circle cx="85" cy="87" r="56" fill="#3B2114" />
    <path
      d="M45 72a46 46 0 0134-28"
      fill="none"
      stroke="#8A5A3A"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

const Pencil = () => (
  <svg
    viewBox="0 0 320 24"
    aria-hidden="true"
    className="w-72 drop-shadow-[0_6px_5px_rgba(0,0,0,0.45)]"
  >
    <rect y="2" width="22" height="20" rx="5" fill="#E58C8C" />
    <rect x="20" y="2" width="16" height="20" fill="#C9CDD0" />
    <rect x="36" y="2" width="236" height="20" fill="#1C6545" />
    <rect x="36" y="8" width="236" height="7" fill="#2C8460" />
    <path d="M272 2l40 10-40 10z" fill="#EBCB9C" />
    <path d="M300 9l14 3-14 3z" fill="#222" />
  </svg>
);

const Desk = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap.from(".piece", {
          opacity: 0,
          scale: 1.25,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ref.current, start: "top 60%", once: true },
        });
      });
      media.add(CAN_DRAG, () => {
        const draggables = Draggable.create(gsap.utils.toArray(".piece"), {
          bounds: ref.current,
          edgeResistance: 0.75,
          inertia: window.matchMedia(MOTION_OK).matches,
        });
        return () => draggables.forEach((draggable) => draggable.kill());
      });
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      style={{ backgroundImage: `url(${wood})` }}
      className="light relative flex flex-wrap items-center justify-center gap-6 overflow-hidden rounded-2xl bg-cover p-5 pb-8 md:p-8 lg:block lg:h-[46rem]"
    >
      <Profile />
      <Piece className="-rotate-6 lg:left-[5%] lg:top-[9%]">
        <Badge />
      </Piece>
      <Piece className="rotate-6 lg:left-[33%] lg:top-[7%]">
        <Sticky />
      </Piece>
      <Piece className="hidden -rotate-12 lg:left-[2%] lg:top-[47%] lg:block">
        <Pencil />
      </Piece>
      <Piece className="rotate-3 lg:left-[25%] lg:top-[46%]">
        <Polaroid />
      </Piece>
      <Piece className="hidden lg:left-[5%] lg:top-[62%] lg:block">
        <Coffee />
      </Piece>
      <p className="pointer-events-none absolute bottom-3 left-8 hidden text-white lg:[@media(hover:hover)]:block">
        Drag things around
      </p>
    </div>
  );
};

export default Desk;
