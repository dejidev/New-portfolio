import { useEffect, useRef, useState } from "react";
import { MOTION_OK } from "../motion";
import { Icon } from "../nav";
import { tech } from "../tech";
import { useTheme } from "../theme";

const names = [
  "React",
  "TypeScript",
  "Python",
  "PyTorch",
  "Next.js",
  "Node.js",
  "TensorFlow",
  "Docker",
  "PostgreSQL",
  "OpenCV",
  "Tailwind CSS",
  "Git",
];
const items = names.map((name) => tech.find((item) => item.name === name));

const STEP = 1 / 120; // seconds per physics step
const PULL = 1500; // how hard a full tilt pulls, in px/s²
const BOUNCE = 0.62;

const radians = (degrees) => (degrees * Math.PI) / 180;

// Which way is down on the screen, from how the phone is held.
const tiltFrom = ({ beta, gamma }) => {
  const x = Math.cos(radians(beta)) * Math.sin(radians(gamma));
  const y = Math.sin(radians(beta));
  const turn = radians(window.screen.orientation?.angle ?? window.orientation ?? 0);
  return {
    x: x * Math.cos(turn) + y * Math.sin(turn),
    y: y * Math.cos(turn) - x * Math.sin(turn),
  };
};

// Some phones, such as iPhones, only share tilt after the visitor allows it from a tap.
const canAsk = () =>
  typeof window.DeviceOrientationEvent?.requestPermission === "function" &&
  window.matchMedia("(pointer: coarse)").matches;

const makeBalls = (width, height) => {
  const radius = Math.max(23, Math.min(42, width / 26));
  const columns = Math.max(1, Math.floor(width / (radius * 2.6)));
  return items.map((item, index) => ({
    item,
    shape: new Path2D(item.logo),
    r: radius * (0.84 + ((index * 7) % 5) * 0.08),
    x: ((index % columns) + 0.5) * (width / columns),
    y: Math.min(height - radius, radius * 1.3 + Math.floor(index / columns) * radius * 2.5),
    vx: Math.cos(index * 2.4) * 90,
    vy: Math.sin(index * 2.4) * 90,
    angle: 0,
    heading: index * 2.4,
  }));
};

const step = (balls, width, height, pull) => {
  balls.forEach((ball) => {
    if (pull) {
      ball.vx += pull.x * PULL * STEP;
      ball.vy += pull.y * PULL * STEP;
    } else {
      // Nothing is pulling: wander, each ball slowly changing its own direction.
      ball.heading += (Math.random() - 0.5) * 0.25;
      ball.vx += Math.cos(ball.heading) * 110 * STEP;
      ball.vy += Math.sin(ball.heading) * 110 * STEP;
    }
    const drag = pull ? 0.9965 : 0.993;
    ball.vx *= drag;
    ball.vy *= drag;
    ball.x += ball.vx * STEP;
    ball.y += ball.vy * STEP;
    ball.angle += (ball.vx / ball.r) * STEP;
  });

  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) {
      const a = balls[i];
      const b = balls[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const gap = Math.hypot(dx, dy) || 0.01;
      const overlap = a.r + b.r - gap;
      if (overlap <= 0) continue;
      const nx = dx / gap;
      const ny = dy / gap;
      a.x -= (nx * overlap) / 2;
      a.y -= (ny * overlap) / 2;
      b.x += (nx * overlap) / 2;
      b.y += (ny * overlap) / 2;
      const closing = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      if (closing <= 0) continue;
      const push = (closing * (1 + BOUNCE)) / 2;
      a.vx -= push * nx;
      a.vy -= push * ny;
      b.vx += push * nx;
      b.vy += push * ny;
    }
  }

  balls.forEach((ball) => {
    const { r } = ball;
    if (ball.x < r || ball.x > width - r) {
      ball.x = Math.max(r, Math.min(width - r, ball.x));
      ball.vx = Math.abs(ball.vx) * BOUNCE * (ball.x === r ? 1 : -1);
      ball.heading = Math.PI - ball.heading;
    }
    if (ball.y < r || ball.y > height - r) {
      ball.y = Math.max(r, Math.min(height - r, ball.y));
      ball.vy = Math.abs(ball.vy) * BOUNCE * (ball.y === r ? 1 : -1);
      ball.heading = -ball.heading;
    }
  });
};

const paint = (context, balls, width, height) => {
  const edge = `rgb(${getComputedStyle(context.canvas).getPropertyValue("--edge").trim().split(" ").join(",")})`;
  context.clearRect(0, 0, width, height);
  balls.forEach(({ x, y, r, angle, item, shape }) => {
    context.save();
    context.translate(x, y);
    context.beginPath();
    context.arc(0, 4, r, 0, Math.PI * 2);
    context.fillStyle = edge;
    context.fill();
    context.beginPath();
    context.arc(0, 0, r, 0, Math.PI * 2);
    context.fillStyle = "#fff";
    context.fill();
    context.rotate(angle);
    context.scale(r / 23, r / 23);
    context.translate(-12, -12);
    context.fillStyle = item.color;
    context.fill(shape);
    context.restore();
  });
};

// Balls made of my tools. They wander, roll the way a phone is tilted, and lean towards a mouse.
const Playground = ({ children }) => {
  const box = useRef(null);
  const canvas = useRef(null);
  const game = useRef({ balls: [], pull: null });
  const [playing, setPlaying] = useState(() => window.matchMedia(MOTION_OK).matches);
  const theme = useTheme();
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    const state = game.current;
    const context = canvas.current.getContext("2d");
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let left = 0;

    const resize = () => {
      const { clientWidth, clientHeight } = box.current;
      if (!clientWidth || (clientWidth === width && clientHeight === height)) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const fresh = !state.balls.length || clientWidth !== state.width;
      width = clientWidth;
      height = clientHeight;
      state.width = width;
      canvas.current.width = width * ratio;
      canvas.current.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (fresh) state.balls = makeBalls(width, height);
      paint(context, state.balls, width, height);
    };

    const tick = (now) => {
      left += Math.min(0.05, (now - last) / 1000);
      last = now;
      for (; left >= STEP; left -= STEP) step(state.balls, width, height, state.pull);
      paint(context, state.balls, width, height);
      frame = requestAnimationFrame(tick);
    };

    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(box.current);

    // Only runs while it can be seen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || !playing) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(box.current);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
    };
  }, [playing, theme]); // Redraws in the new colours, even while paused.

  // Tilt works at once where the phone shares it. If nothing arrives, offer the button.
  useEffect(() => {
    const offer = setTimeout(() => setNeedsTap(canAsk()), 1500);
    const tilt = (event) => {
      if (event.beta === null || event.gamma === null) return;
      clearTimeout(offer);
      setNeedsTap(false);
      const pull = tiltFrom(event);
      // Lying flat, nothing pulls, so the balls wander.
      game.current.pull = Math.hypot(pull.x, pull.y) > 0.08 ? pull : null;
    };
    window.addEventListener("deviceorientation", tilt);
    return () => {
      clearTimeout(offer);
      window.removeEventListener("deviceorientation", tilt);
    };
  }, []);

  const allowTilt = async () => {
    try {
      const answer = await window.DeviceOrientationEvent.requestPermission();
      if (answer === "granted") setNeedsTap(false);
    } catch {
      // Refused or unavailable: the balls keep wandering.
    }
  };

  const place = (event) => {
    const area = box.current.getBoundingClientRect();
    return { x: event.clientX - area.left, y: event.clientY - area.top, area };
  };

  const lean = (event) => {
    if (event.pointerType !== "mouse") return;
    const { x, y, area } = place(event);
    game.current.pull = { x: (x / area.width - 0.5) * 1.5, y: (y / area.height - 0.5) * 1.5 };
  };

  const release = (event) => {
    if (event.pointerType === "mouse") game.current.pull = null;
  };

  // A tap or click scatters the balls nearby.
  const scatter = (event) => {
    const { x, y } = place(event);
    game.current.balls.forEach((ball) => {
      const dx = ball.x - x;
      const dy = ball.y - y;
      const gap = Math.hypot(dx, dy) || 1;
      const force = Math.max(0, 1 - gap / 260) * 1100;
      ball.vx += (dx / gap) * force;
      ball.vy += (dy / gap) * force;
    });
  };

  return (
    <>
      <div
        ref={box}
        onPointerMove={lean}
        onPointerLeave={release}
        onPointerDown={scatter}
        className="relative h-60 touch-pan-y select-none overflow-hidden rounded-3xl bg-tray md:h-64"
      >
        <p className="absolute inset-0 grid place-content-center px-6 text-center font-serif text-[clamp(2.5rem,7vw,5.5rem)] leading-none tracking-[-0.025em] text-leaf">
          Thanks for stopping by
        </p>
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      </div>
      <div className="mt-4 flex min-h-[2.75rem] items-center gap-2">
        <div className="mr-auto">{children}</div>
        {needsTap && playing && (
          <button
            type="button"
            onClick={allowTilt}
            className="h-11 rounded-full bg-green px-5 text-sm font-medium text-white"
          >
            Tilt to play
          </button>
        )}
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause the balls" : "Play the balls"}
          className="grid h-11 w-11 place-items-center rounded-full bg-sage"
        >
          <Icon>{playing ? <path d="M9 6v12M15 6v12" /> : <path d="M8 5.5v13l10-6.5z" />}</Icon>
        </button>
      </div>
    </>
  );
};

export default Playground;
