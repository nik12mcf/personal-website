"use client";

import { useEffect, useRef } from "react";

// --- Steve pixel map (16 wide x 32 tall) ---------------------------------
const MAP = [
  "    HHHHHHHH    ",
  "    HHHHHHHH    ",
  "    HSSSSSSH    ",
  "    HSSSSSSH    ",
  "    HEISSEIH    ",
  "    HSSssSSH    ",
  "    HSssssSH    ",
  "    sSSSSSSs    ",
  "  TTTTTTTTTTTT  ",
  "  TTTTTTTTTTTT  ",
  "  TTTTTTTTTTTT  ",
  "  TTTTTTTTTTTT  ",
  "  TTTTTTTTTTTT  ",
  "  TTTTTTTTTTTT  ",
  "  TTTTTTTTTTTT  ",
  "  TTTTTTTTTTTT  ",
  "  TTTTTTTTTTTT  ",
  "  SSTTTTTTTTSS  ",
  "  SSTTTTTTTTSS  ",
  "  ssTTTTTTTTss  ",
  "    PPPppPPP    ",
  "    PPPppPPP    ",
  "    PPPppPPP    ",
  "    PPPppPPP    ",
  "    PPPppPPP    ",
  "    PPPppPPP    ",
  "    PPPppPPP    ",
  "    PPPppPPP    ",
  "    PPPppPPP    ",
  "    PPPppPPP    ",
  "    BBBBBBBB    ",
  "    BBBBBBBB    ",
];

const COLORS: Record<string, string> = {
  H: "#241609", // hair
  S: "#c79b6d", // skin
  s: "#a97c50", // skin shadow
  E: "#ffffff", // eye white
  I: "#4646b4", // iris
  T: "#12a3a3", // shirt (cyan)
  P: "#3b3b9e", // pants
  p: "#2e2e7a", // pants shadow
  B: "#47443e", // boots
};

const STEVE_W = 52; // rendered px
const STEVE_H = 104;

// physics
const SPEED = 190; // px/s
const GRAVITY = 2600; // px/s^2
const JUMP_V = 820; // px/s

export default function Steve() {
  const posRef = useRef<HTMLDivElement>(null); // handles x + jump
  const faceRef = useRef<HTMLDivElement>(null); // handles facing
  const bodyRef = useRef<HTMLDivElement>(null); // handles walk bob

  useEffect(() => {
    const keys = new Set<string>();
    const st = {
      x: Math.max(24, window.innerWidth * 0.1),
      y: 0, // height above ground
      vy: 0,
      onGround: true,
      face: 1 as 1 | -1,
      walking: false,
    };

    const isLeft = (k: string) => k === "ArrowLeft" || k === "a" || k === "A";
    const isRight = (k: string) => k === "ArrowRight" || k === "d" || k === "D";
    const isJump = (k: string) => k === " " || k === "ArrowUp" || k === "w" || k === "W";

    const onDown = (e: KeyboardEvent) => {
      const k = e.key;
      if (isLeft(k) || isRight(k) || isJump(k)) e.preventDefault();
      keys.add(k);
      if (isJump(k) && st.onGround) {
        st.vy = JUMP_V;
        st.onGround = false;
      }
    };
    const onUp = (e: KeyboardEvent) => keys.delete(e.key);

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);

    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      let dir = 0;
      for (const k of keys) {
        if (isLeft(k)) dir -= 1;
        if (isRight(k)) dir += 1;
      }
      dir = Math.sign(dir);

      st.x += dir * SPEED * dt;
      st.x = Math.max(4, Math.min(window.innerWidth - STEVE_W - 4, st.x));
      if (dir !== 0) st.face = dir as 1 | -1;
      st.walking = dir !== 0 && st.onGround;

      // gravity / jump
      st.vy -= GRAVITY * dt;
      st.y += st.vy * dt;
      if (st.y <= 0) {
        st.y = 0;
        st.vy = 0;
        st.onGround = true;
      }

      if (posRef.current) {
        posRef.current.style.transform = `translate3d(${st.x}px, ${-st.y}px, 0)`;
      }
      if (faceRef.current) {
        faceRef.current.style.transform = `scaleX(${st.face})`;
      }
      if (bodyRef.current) {
        bodyRef.current.classList.toggle("steve-walking", st.walking);
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, []);

  const cols = MAP[0].length;
  const rows = MAP.length;

  return (
    <div
      ref={posRef}
      className="absolute bottom-[52px] left-0 will-change-transform"
      style={{ width: STEVE_W, height: STEVE_H }}
      aria-hidden
    >
      <div ref={faceRef}>
        <div ref={bodyRef} className="drop-shadow-[3px_6px_0_rgba(0,0,0,0.2)]">
          <svg
            viewBox={`0 0 ${cols} ${rows}`}
            width={STEVE_W}
            height={STEVE_H}
            shapeRendering="crispEdges"
          >
            {MAP.flatMap((row, y) =>
              row.split("").map((ch, x) =>
                ch === " " ? null : (
                  <rect
                    key={`${x}-${y}`}
                    x={x}
                    y={y}
                    width={1}
                    height={1}
                    fill={COLORS[ch]}
                  />
                ),
              ),
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
