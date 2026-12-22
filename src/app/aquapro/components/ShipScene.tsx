import type { CSSProperties } from "react";
import motion from "./aquapro.module.css";
import { startAt } from "./styles";

// The workflow picture: a cut-away ship at sea (left), a satellite, and the office and yard ashore (right).
// Coordinates are the drawing's own; ship and shore meet at x = 1160.

/** One path holding the same small shape at every x, y position. */
const repeat = (xs: number[], ys: number[], shape: string) =>
  ys.flatMap((y) => xs.map((x) => `M${x} ${y}${shape}`)).join("");

const officeWindows = repeat([1452, 1482, 1512], [176, 210, 244, 278], "h18v20h-18z");
const cabinWindows = repeat([950, 978, 1006, 1034], [118, 146, 174, 202], "h16v13h-16z");
// One unlit cabin per deck, drawn over the lit ones.
const darkCabins = "M950 118h16v13h-16zM978 146h16v13h-16zM1006 174h16v13h-16zM1034 202h16v13h-16z";
const waves = `M260 360q20-10 40 0${"t40 0".repeat(30)}V460H260z`;

// Bars on the office screen, which rise as each record arrives.
const levels = [
  { d: "M1356 250v-34h11v34z", fill: "#41c4e6" },
  { d: "M1373 250v-48h11v48z", fill: "#ff9670" },
  { d: "M1390 250v-28h11v28z", fill: "#ffd98a" },
  { d: "M1407 250v-56h11v56z", fill: "#7fe3b0" },
];

// Records in transit; `rest` is where each one stands when motion is reduced.
const packets = [
  { line: "#19697a", rest: [1040, 62] },
  { line: "#c24a22", rest: [1120, 58] },
  { line: "#19697a", rest: [1200, 70] },
  { line: "#b0790a", rest: [1280, 102] },
];

function Shore() {
  return (
    <>
      {/* Yard crane and containers */}
      <path d="M1640 326V130M1800 326V130M1590 134h270M1640 200h160" fill="none" stroke="#c4dbe5" strokeWidth="8" />
      <path d="M1612 298h70v28h-70zM1686 268h70v28h-70z" fill="#136281" />
      <path d="M1686 298h70v28h-70z" fill="#c24a22" />
      <path d="M1760 298h70v28h-70z" fill="#41c4e6" />
      <path d="M1612 268h70v28h-70zM1834 298h70v28h-70z" fill="#e0b04a" />
      {/* Office */}
      <path d="M1336 326V160h222v166z" fill="#fff" stroke="#b9ccd6" strokeWidth="3" />
      <path d="M1326 148h242v14h-242z" fill="#136281" />
      <path d={officeWindows} fill="#bfe3ef" />
      <path d="M1348 180h84v80h-84z" fill="#0a2634" />
      {levels.map((l, i) => (
        <path key={l.d} className={motion.level} style={startAt(i)} d={l.d} fill={l.fill} />
      ))}
      <path d="M1372 326v-46h36v46z" fill="#136281" />
      <path d="M1378 148v-12M1362 120q4 20 26 20z" stroke="#136281" strokeWidth="4" fill="#136281" />
    </>
  );
}

function Satellite() {
  return (
    <>
      <g className={motion.linked} fill="none" stroke="#2ba6c9" strokeWidth="3" strokeDasharray="4 12" strokeLinecap="round">
        <path className={motion.ray} d="M946 66 1160 56" />
        <path className={motion.ray} d="M1160 56 1378 134" />
      </g>
      <g transform="translate(1160 48)">
        <path d="M-62-12h40v24h-40zM22-12h40v24H22z" fill="#2ba6c9" />
        <path d="M-42-12v24M42-12v24M-22 0h44" stroke="#0a2634" strokeWidth="3" />
        <path d="M-14-16h28v32h-28z" fill="#ffd98a" />
      </g>
    </>
  );
}

function DeckCrane({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M490 240v-16h104v16z" fill="#41c4e6" />
      <path d="M496 224v-8h92v8z" fill="#a9e2f2" />
      <path d="M618 240v-104h14v104z" fill="#e8f1f5" />
      <path d="M612 136h26v22h-26z" fill="#136281" />
      <path d="M620 150 516 204" stroke="#e8f1f5" strokeWidth="6" />
    </g>
  );
}

function EngineRoom() {
  return (
    <>
      <rect x="868" y="260" width="206" height="106" rx="10" fill="#0b2238" stroke="#ff9670" strokeWidth="4" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${i * 32} 0)`}>
          <path d="M884 272h24v30h-24z" fill="#5f7a8a" />
          <path className={motion.piston} style={startAt(i * -0.23)} d="M888 276h16v12h-16zM894 288h4v26h-4z" fill="#ffd98a" />
        </g>
      ))}
      <path d="M880 312h168v32H880z" fill="#41c4e6" />
      <path d={repeat([890, 922, 954, 986], [322], "h12v12h-12z")} fill="#0b3a5c" />
      <path
        className={motion.gear}
        d="M1024 316h8v5l6 2 4-4 5 5-4 5 2 5h6v8h-6l-2 5 4 5-5 5-5-4-5 2v6h-8v-6l-5-2-5 4-5-5 4-5-2-5h-6v-8h6l2-5-4-5 5-5 4 4 6-2z"
        fill="#ffd98a"
      />
    </>
  );
}

function StoreRoom() {
  return (
    <>
      <rect x="690" y="260" width="156" height="78" rx="10" fill="#0b2238" stroke="#ff9670" strokeWidth="4" />
      <path d="M702 296h132M702 328h132" stroke="#9db8cb" strokeWidth="4" />
      <path d="M710 274h20v20h-20zM764 278h26v16h-26zM738 308h26v18h-26zM806 304h18v22h-18z" fill="#ffd98a" />
      <path d="M738 280h18v14h-18zM800 272h20v22h-20zM710 306h18v20h-18zM774 310h22v16h-22z" fill="#41c4e6" />
    </>
  );
}

function Ship() {
  return (
    <g transform="translate(-40 0)">
      <path d="M1086 350h40" stroke="#dfe9ef" strokeWidth="6" />
      <path className={motion.propeller} d="M1124 350q-9-14-2-32 10 14 6 32 9 14 2 32-10-14-6-32z" fill="#ffd98a" />
      <path d="M1140 312h18v70h-18z" fill="#6f2114" />
      <DeckCrane x={0} />
      <DeckCrane x={200} />
      {/* Bridge and funnel */}
      <path d="M936 240V104h136v136z" fill="#f3f8fb" />
      <path d="M1050 104h22v136h-22z" fill="#cfdfe8" />
      <path d={cabinWindows} fill="#ffd98a" />
      <path d={darkCabins} fill="#26475f" />
      <path d="M916 82h166v24H916z" fill="#fff" />
      <path d="M922 87h118v12H922z" fill="#0b3a5c" />
      <path d="M1072 240V118h44v122z" fill="#d9603c" />
      <path d="M1072 138h44v14h-44z" fill="#fff" />
      <path d="M986 84V60" stroke="#fff" strokeWidth="5" />
      <path className={motion.radar} d="M958 54h56v7h-56z" fill="#41c4e6" />
      {/* Hull */}
      <path d="M200 240h964l-10 72-66 14-6 56H200z" fill="url(#aquapro-hull)" />
      <path d="M200 240h964l-2 12H200z" fill="#ff9670" />
      <path d="M200 350h884l-4 32H200z" fill="#6f2114" />
      <EngineRoom />
      <StoreRoom />
    </g>
  );
}

export default function ShipScene({ label }: { label: string }) {
  return (
    <svg
      viewBox="440 14 1440 380"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={label}
      className="block h-60 w-full lg:h-auto"
    >
      <defs>
        <linearGradient id="aquapro-hull" x2="0" y2="1">
          <stop stopColor="#d9603c" />
          <stop offset="1" stopColor="#a33a22" />
        </linearGradient>
        <clipPath id="aquapro-sea">
          <path d="M200 0h960v460H200z" />
        </clipPath>
      </defs>
      <path d="M200 0h960v460H200z" fill="#0a2634" />
      <path d="M1160 0h760v460h-760z" fill="#f2f8fb" />
      <Shore />
      <Satellite />
      <g clipPath="url(#aquapro-sea)">
        <path d="M200 330h960v130H200z" fill="#0f4256" />
        <g className={motion.swell}>
          <Ship />
        </g>
        <path className={motion.wave} d={waves} fill="#156380" opacity=".5" />
      </g>
      <path d="M1160 326h760v134h-760z" fill="#d9e6ec" />
      <path d="M1160 326h760v9h-760z" fill="#b5cad5" />
      {packets.map(({ line, rest: [x, y] }, i) => (
        <g key={x} className={motion.packet} style={{ ...startAt(i), "--rx": `${x}px`, "--ry": `${y}px` } as CSSProperties}>
          <path d="M-13-16h20l7 7v25h-27z" fill="#fff" stroke="#136281" strokeWidth="2" />
          <path d="M-7-4h13M-7 3h13M-7 10h8" stroke={line} strokeWidth="3" />
        </g>
      ))}
    </svg>
  );
}
