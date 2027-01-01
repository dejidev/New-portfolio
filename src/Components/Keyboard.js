import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "../motion";
import { tech } from "../tech";
import Logo from "./Logo";

const keycap =
  "flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-xl px-1 text-center text-[0.7rem] font-medium leading-tight md:text-xs lg:text-sm transition-[transform,box-shadow,background-color] duration-100 active:translate-y-[5px] active:shadow-none";

// Pointing at a key, or pressing it, shows where that technology is used.
const Keyboard = () => {
  const ref = useRef(null);
  const [active, setActive] = useState(tech.find((item) => item.name === "React"));

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".key", {
          y: 14,
          opacity: 0,
          duration: 0.35,
          ease: "back.out(2)",
          stagger: { each: 0.03, from: "random" },
          scrollTrigger: { trigger: ref.current, start: "top 65%", once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <div className="wrap">
      <div ref={ref} className="rounded-3xl bg-tray p-4 md:p-8">
        <div
          role="status"
          className="flex min-h-[9.5rem] items-center gap-5 rounded-2xl bg-panel px-6 py-5 text-white md:min-h-[7.5rem] md:px-8"
        >
          <Logo item={active} tinted={false} className="h-12 w-12 shrink-0" />
          <div>
            <p className="font-serif text-3xl leading-tight md:text-4xl">{active.name}</p>
            <p className="text-white/75 md:text-lg">{active.use}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2 md:mt-6 md:grid-cols-8 md:gap-3">
          {tech.map((item) => (
            <div key={item.name} className="key">
              <button
                type="button"
                aria-pressed={item === active}
                onClick={() => setActive(item)}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActive(item)}
                onFocus={() => setActive(item)}
                className={`${keycap} ${
                  item === active
                    ? "light translate-y-[5px] bg-[#FFE27A] shadow-[0_1px_0_#C9A72E]"
                    : "bg-key shadow-[0_6px_0_rgb(var(--edge))]"
                }`}
              >
                <Logo item={item} className="h-7 w-7 md:h-9 md:w-9" />
                {item.name}
              </button>
            </div>
          ))}
          <div className="key col-span-2">
            <a href="#contact" className={`${keycap.replace("aspect-square", "h-full")} bg-green text-white shadow-[0_6px_0_#0F3F2A]`}>
              <span aria-hidden="true" className="text-3xl leading-none">
                ↵
              </span>
              Hire me
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Keyboard;
