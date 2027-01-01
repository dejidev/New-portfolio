import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, Draggable, InertiaPlugin, ScrollTrigger);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const CAN_DRAG = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

export { Draggable, gsap, useGSAP };
