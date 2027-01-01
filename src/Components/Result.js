import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../motion";

const RESULT = 76;
const statement = "I like work I can measure, and I say plainly what doesn't work yet.";

// The number counts up, then the sentence lights up word by word.
const Result = () => {
  const ref = useRef(null);
  const number = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const digits = number.current;
        const count = { value: 0 };
        gsap.to(count, {
          value: RESULT,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => {
            digits.textContent = Math.round(count.value);
          },
          scrollTrigger: { trigger: ref.current, start: "top 60%", once: true },
        });
        gsap.fromTo(
          ".word",
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: ".statement",
              start: "top 85%",
              end: "bottom 50%",
              scrub: true,
            },
          }
        );
        return () => {
          digits.textContent = RESULT;
        };
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="mt-28 bg-panel py-20 text-white md:mt-40 md:py-28">
      <div className="wrap">
        <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[auto_1fr]">
          <p className="font-serif text-[clamp(9rem,27vw,23rem)] leading-[0.8] tracking-[-0.05em]">
            <span className="sr-only">{RESULT}%</span>
            <span aria-hidden="true">
              <span ref={number}>{RESULT}</span>
              <span className="text-[#FFE27A]">%</span>
            </span>
          </p>
          <p className="max-w-[34ch] text-xl leading-relaxed text-white/80">
            of staged exam violations were caught by Exam Monitor in classroom tests: 74 out of 97,
            on one ordinary computer.
          </p>
        </div>
        <p className="statement mt-24 max-w-[20ch] font-serif text-[clamp(2.5rem,6vw,5.25rem)] leading-[1.05] tracking-[-0.025em] md:mt-32">
          {statement.split(" ").map((word, index) => (
            <span key={index} className="word">
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default Result;
