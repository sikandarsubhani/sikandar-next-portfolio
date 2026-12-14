"use client";

import { useEffect, useRef, useState } from "react";

const FACE_CENTERS: Array<number> = [110, 410, 710, 1010, 1310];
const EDGE_CENTERS: Array<number> = [260, 560, 860, 1160];
const SPLIT = 710;
const SEAM: Array<[number, number]> = [
  [712, 120],
  [702, 145],
  [719, 165],
  [703, 190],
  [716, 215],
  [702, 240],
  [712, 265],
  [712, 285],
];
const SHARDS: Array<[number, number, number, number]> = [
  [708, 150, -60, -70],
  [716, 196, 70, -50],
  [704, 230, -50, 80],
  [714, 250, 64, 66],
];

/** A detailed vector chain on two 3D planes. It tilts with the pointer, rolls, and snaps in the middle. */
function BrokenChain() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [broken, setBroken] = useState<boolean>(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setBroken(true), 900);
    const wrap = wrapRef.current;
    function onMove(event: PointerEvent) {
      if (!wrap) return;
      wrap.style.setProperty("--px", String((event.clientX / window.innerWidth) * 2 - 1));
      wrap.style.setProperty("--py", String((event.clientY / window.innerHeight) * 2 - 1));
    }
    window.addEventListener("pointermove", onMove);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const seam = SEAM.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <div aria-hidden>
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="chain-face" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5d5d66" />
            <stop offset="0.38" stopColor="#25252b" />
            <stop offset="1" stopColor="#09090b" />
          </linearGradient>
          <linearGradient id="chain-edge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#74747d" />
            <stop offset="0.45" stopColor="#26262c" />
            <stop offset="1" stopColor="#07070a" />
          </linearGradient>
          <linearGradient id="chain-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="chain-hole" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#000000" stopOpacity="0.75" />
            <stop offset="0.6" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
          <clipPath id="chain-clip-left">
            <polygon points={`0,100 ${seam} 0,300`} />
          </clipPath>
          <clipPath id="chain-clip-right">
            <polygon points={`1420,100 1420,300 ${seam}`} />
          </clipPath>
        </defs>
      </svg>

      <div
        ref={wrapRef}
        className="chain-wrap relative mx-auto w-[min(52rem,64vw,78svh)]"
        style={{ aspectRatio: "1420 / 400" }}
      >
        <div className="chain-tilt absolute inset-0">
          <div className="chain-roll absolute inset-0">
            <svg
              viewBox="0 0 720 400"
              className="chain-plane"
              style={{ left: 0, width: `${(720 / 1420) * 100}%` }}
              data-side="left"
              data-broken={broken || undefined}
            >
              <Face cx={FACE_CENTERS[0]} />
              <Edge cx={EDGE_CENTERS[0]} />
              <Face cx={FACE_CENTERS[1]} />
              <Edge cx={EDGE_CENTERS[1]} />
              <Face cx={SPLIT} clip="chain-clip-left" />
              <polyline points={seam} fill="none" stroke="#9a9aa4" strokeWidth="3" strokeLinejoin="round" />
              <Shards />
            </svg>
            <svg
              viewBox="700 0 720 400"
              className="chain-plane"
              style={{ left: `${(700 / 1420) * 100}%`, width: `${(720 / 1420) * 100}%` }}
              data-side="right"
              data-broken={broken || undefined}
            >
              <Face cx={SPLIT} clip="chain-clip-right" />
              <polyline points={seam} fill="none" stroke="#9a9aa4" strokeWidth="3" strokeLinejoin="round" />
              <Edge cx={EDGE_CENTERS[2]} />
              <Face cx={FACE_CENTERS[3]} />
              <Edge cx={EDGE_CENTERS[3]} />
              <Face cx={FACE_CENTERS[4]} />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

type FaceProps = { cx: number; clip?: string };

/** A link seen face-on: a stadium ring with a lit rim, a shaded hole and a body gradient. */
function Face({ cx, clip }: FaceProps) {
  const outer = stadium(cx - 110, 135, 220, 130);
  const inner = stadium(cx - 80, 165, 160, 70);
  const rim = stadium(cx - 107, 138, 214, 124);
  return (
    <g clipPath={clip ? `url(#${clip})` : undefined}>
      <path d={`${outer} ${inner}`} fillRule="evenodd" fill="url(#chain-face)" />
      <path d={rim} fill="none" stroke="url(#chain-rim)" strokeWidth="3" />
      <path d={inner} fill="none" stroke="url(#chain-hole)" strokeWidth="7" />
      <path
        d={`M ${cx - 86} 168 A 58 58 0 0 1 ${cx - 40} 146`}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.28"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

type EdgeProps = { cx: number };

/** A link seen edge-on: a rounded bar shaded like a cylinder. */
function Edge({ cx }: EdgeProps) {
  return (
    <g>
      <rect x={cx - 95} y={185} width={190} height={30} rx={15} fill="url(#chain-edge)" />
      <rect x={cx - 80} y={190} width={160} height={4} rx={2} fill="#ffffff" fillOpacity="0.38" />
      <rect x={cx - 95} y={185} width={190} height={30} rx={15} fill="none" stroke="#000000" strokeOpacity="0.5" />
    </g>
  );
}

function Shards() {
  return (
    <>
      {SHARDS.map(([x, y, sx, sy], i) => (
        <polygon
          key={i}
          className="chain-shard"
          points={`${x},${y} ${x + 9},${y + 3} ${x + 3},${y + 11}`}
          fill="#0b0b0c"
          style={{ "--sx": `${sx}px`, "--sy": `${sy}px` } as React.CSSProperties}
        />
      ))}
    </>
  );
}

function stadium(x: number, y: number, w: number, h: number): string {
  const r = h / 2;
  return `M ${x + r} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x + r} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`;
}

export default BrokenChain;
