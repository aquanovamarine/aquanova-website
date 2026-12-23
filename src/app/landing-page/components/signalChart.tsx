// Drawing for the "When the signal drops" section: work recorded on board with no connection reaches the office once it returns.
// Wide screens read it left to right; phones get their own drawing that reads top to bottom.

const sky = "#5FD3F7"; // sent straight away
const orange = "#FF8A5C"; // saved on board, sent later
const rail = "#2C5C82";

const alt =
  "Crew keep recording work while the ship has no connection. The saved records reach the office when the connection returns.";

const saved = ["Running hours", "Work order", "Position report", "Noon report"];

const dashed = { fill: "none", stroke: orange, strokeWidth: 2.5, strokeDasharray: "2 7", strokeLinecap: "round" } as const;

function Dot({ x, y, color }: { x: number; y: number; color: string }) {
  return <circle cx={x} cy={y} r={9} fill={color} stroke="#042A4A" strokeWidth={4} />;
}

function WideChart() {
  return (
    <svg viewBox="0 0 1240 350" role="img" aria-label={alt} className="mt-11 hidden w-full lg:block" fill="#fff" fontSize={16} fontWeight={500}>
      <rect x={330} y={8} width={610} height={334} rx={16} fill="#0B3A60" />
      <text x={635} y={38} textAnchor="middle" fontSize={17} fill="#A9C6DA">
        No connection
      </text>
      <g fontSize={17} fontWeight={600}>
        <text y={82}>Connection</text>
        <text y={166}>On board</text>
        <text y={318}>Office</text>
      </g>
      <path
        d="M130 60H290C325 60 315 94 350 94H920C955 94 945 60 980 60H1238"
        fill="none"
        stroke={sky}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path d="M130 160H1240M130 312H1240" stroke={rail} strokeWidth={2} />
      {saved.map((label, i) => {
        const x = 410 + i * 140;
        const lane = 244 - i * 18;
        const end = 970 + i * 34;
        return (
          <g key={label}>
            <path d={`M${x} 160V${lane - 10}Q${x} ${lane} ${x + 10} ${lane}H${end - 10}Q${end} ${lane} ${end} ${lane + 10}V312`} {...dashed} />
            <Dot x={x} y={160} color={orange} />
            <Dot x={end} y={312} color={orange} />
            <text x={x} y={138} textAnchor="middle">
              {label}
            </text>
          </g>
        );
      })}
      {[
        { x: 220, label: "Noon report" },
        { x: 1170, label: "Work order" },
      ].map(({ x, label }) => (
        <g key={x}>
          <path d={`M${x} 160V312`} stroke={sky} strokeWidth={2.5} />
          <Dot x={x} y={160} color={sky} />
          <Dot x={x} y={312} color={sky} />
          <text x={x} y={138} textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function TallChart() {
  return (
    <svg
      viewBox="0 0 320 440"
      role="img"
      aria-label={alt}
      className="mx-auto mt-9 w-full max-w-[420px] lg:hidden"
      fill="#fff"
      fontSize={15}
      fontWeight={500}
    >
      <rect y={98} width={320} height={226} rx={14} fill="#0B3A60" />
      <text x={14} y={124} fill="#A9C6DA">
        No connection
      </text>
      <g fontSize={16} fontWeight={600} textAnchor="middle">
        <text x={130} y={22}>On board</text>
        <text x={290} y={22}>Office</text>
      </g>
      <path d="M150 38V436M290 38V436" stroke={rail} strokeWidth={2} />
      {saved.map((label, i) => {
        const y = 154 + i * 44;
        const lane = 250 - i * 20;
        const end = 346 + i * 15;
        return (
          <g key={label}>
            <path d={`M150 ${y}H${lane - 8}Q${lane} ${y} ${lane} ${y + 8}V${end - 8}Q${lane} ${end} ${lane + 8} ${end}H290`} {...dashed} />
            <Dot x={150} y={y} color={orange} />
            <circle cx={290} cy={end} r={6} fill={orange} />
            <text x={134} y={y + 5} textAnchor="end">
              {label}
            </text>
          </g>
        );
      })}
      {[
        { y: 66, label: "Noon report" },
        { y: 424, label: "Work order" },
      ].map(({ y, label }) => (
        <g key={y}>
          <path d={`M150 ${y}H290`} stroke={sky} strokeWidth={2.5} />
          <Dot x={150} y={y} color={sky} />
          <Dot x={290} y={y} color={sky} />
          <text x={134} y={y + 5} textAnchor="end">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** The drawing's signal line as an underline, as wide as its title: it dips, the work (orange dots) carries on, and it comes back. */
export function SignalUnderline() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 44" className="mt-3 w-0 min-w-full lg:mt-3.5" fill="none">
      <path
        d="M5 10H170C200 10 195 34 225 34H375C405 34 400 10 430 10H595"
        stroke="#1FB2E8"
        strokeWidth={8}
        strokeLinecap="round"
      />
      {[260, 300, 340].map((x) => (
        <circle key={x} cx={x} cy={12} r={6.5} fill="#E8622F" />
      ))}
    </svg>
  );
}

export default function SignalChart() {
  return (
    <>
      <WideChart />
      <TallChart />
    </>
  );
}
