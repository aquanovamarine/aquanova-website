"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useMotion } from "@/app/aquapro/components/MotionProvider";
import aquapro from "@/app/aquapro/components/aquapro.module.css";
import { delay } from "../delay";
import styles from "./aquacrew.module.css";

/* ---------- Building blocks ---------- */

const icons = {
  dash: <path d="M3 3h6v8H3zM11 3h6v4h-6zM11 9h6v8h-6zM3 13h6v4H3z" />,
  crew: (
    <>
      <circle cx="7.5" cy="7" r="3" />
      <path d="M2 17q0-5 5.500-5t5.500 5M13 4a3 3 0 0 1 0 6M15 12q3 1 3 5" />
    </>
  ),
  id: (
    <>
      <rect x="2" y="4" width="16" height="12" rx="2" />
      <circle cx="7" cy="9" r="2" />
      <path d="M4 14q3-3 6 0M12 8h4M12 12h4" />
    </>
  ),
  bag: (
    <>
      <rect x="2" y="6" width="16" height="11" rx="2" />
      <path d="M7 6V3h6v3M2 11h16" />
    </>
  ),
  calendar: (
    <>
      <rect x="2" y="4" width="16" height="13" rx="2" />
      <path d="M2 8h16M6 2v3M14 2v3M6 12h4" />
    </>
  ),
  anchor: (
    <>
      <circle cx="10" cy="4" r="2" />
      <path d="M10 6v12M3 11q0 7 7 7t7-7M6 9h8" />
    </>
  ),
  ship: <path d="M2 12h16l-3 5H5zM5 12V7h10v5M10 7V3" />,
  plane: <path d="m2 11 16-8-5 15-3-6zM10 12l8-9" />,
  medical: (
    <>
      <path d="M4 3v5a4 4 0 0 0 8 0V3M8 12v2a4 4 0 0 0 8 0v-2" />
      <circle cx="16" cy="10" r="2" />
    </>
  ),
  certificate: <path d="M4 2h8l4 4v12H4zM12 2v4h4M7 12l2 2 4-4" />,
  clipboard: <path d="M5 3h10v15H5zM8 2h4v3H8zM8 9h4M8 13h4" />,
  chart: <path d="M2 11h4l2-6 4 11 2-5h4" />,
  bed: <path d="M2 16V5M2 13h16v3M18 13v-3H8V8H2" />,
  car: <path d="M2 14v-4l3-1 2-4h7l3 5 1 1v3zM5 14v2M15 14v2" />,
  warning: <path d="M10 3 2 17h16zM10 8v4M10 14v.5" />,
};
type IconName = keyof typeof icons;
type Tone = "blue" | "yellow" | "red" | "purple" | "green" | "teal" | "neutral";

const Icon = ({ name }: { name: IconName }) => (
  <svg className={styles.ic} viewBox="0 0 20 20" aria-hidden="true">
    {icons[name]}
  </svg>
);

/** A status label. With `at`, it pops in after that many seconds. */
const Pill = ({ tone, at, children }: { tone: Tone; at?: number; children: ReactNode }) => (
  <span className={`${styles.pill} ${styles[tone]} ${at ? styles.pop : ""}`} style={at ? delay(at) : undefined}>
    {children}
  </span>
);

const Kpi = ({ value, label, tone, icon, at = 0 }: { value: ReactNode; label: string; tone: Tone; icon: IconName; at?: number }) => (
  <div className={`${styles.card} ${styles.kpi}`} style={delay(at)}>
    <i className={styles[tone]}>
      <Icon name={icon} />
    </i>
    <div>
      <b>{value}</b>
      <span>{label}</span>
    </div>
  </div>
);

const Title = ({ title, text, children }: { title: string; text: string; children?: ReactNode }) => (
  <div className={styles.screenTitle}>
    <div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
    {children}
  </div>
);

const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className={`${styles.card} ${styles.scroll}`}>
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((cells, i) => (
          <tr key={i}>
            {cells.map((cell, j) => (
              <td key={j}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Booking = ({ icon, title, text, status, at }: { icon: IconName; title: string; text: string; status: "Confirmed" | "Pending"; at: number }) => (
  <div className={styles.booking} style={delay(at)}>
    <i>
      <Icon name={icon} />
    </i>
    <span>
      {title}
      <small>{text}</small>
    </span>
    <Pill tone={status === "Confirmed" ? "green" : "yellow"}>{status}</Pill>
  </div>
);

/* ---------- The 12 screens (sample data) ---------- */

const fleet = [
  { vessel: "MV Example 1", crew: 24, status: "Fully manned", tone: "green", bar: "#26a98e" },
  { vessel: "MV Example 2", crew: 22, status: "2 open positions", tone: "yellow", bar: "#d9ab14" },
  { vessel: "MV Example 3", crew: 26, status: "2 extra crew", tone: "purple", bar: "#9a4fd1" },
  { vessel: "MV Example 4", crew: 24, status: "Fully manned", tone: "green", bar: "#26a98e" },
] as const;

const Dashboard = () => (
  <>
    <Title title="Dashboard" text="Crew overview, 23 December 2026" />
    <div className={`${styles.row} ${styles.cols4}`}>
      <Kpi value={148} label="Active crew" tone="blue" icon="crew" />
      <Kpi value={96} label="Onboard" tone="teal" icon="ship" at={0.08} />
      <Kpi value={34} label="Available" tone="green" icon="crew" at={0.16} />
      <Kpi value={18} label="On leave" tone="neutral" icon="calendar" at={0.24} />
    </div>
    <div className={`${styles.row} ${styles.cols4}`}>
      <Kpi value={4} label="Certificates to review" tone="purple" icon="certificate" at={0.32} />
      <Kpi value={6} label="Certificates expiring" tone="yellow" icon="warning" at={0.4} />
      <Kpi value={12} label="Reliefs due" tone="red" icon="warning" at={0.48} />
      <Kpi value={3} label="Crew changes" tone="blue" icon="ship" at={0.56} />
    </div>
    <div className={styles.card}>
      <h4>Fleet manning</h4>
      {fleet.map((v, i) => (
        <div key={v.vessel} className={styles.manning}>
          <span>{v.vessel}</span>
          <div className={styles.bar}>
            <i style={{ width: `${(v.crew / 26) * 100}%`, background: v.bar, ...delay(0.4 + i * 0.12) }} />
          </div>
          <b>{v.crew} / 24</b>
          <span>
            <Pill tone={v.tone}>{v.status}</Pill>
          </span>
        </div>
      ))}
    </div>
  </>
);

const recordSections = [
  "Personal details",
  "Passport and seaman book",
  "Next of kin",
  "Dependants",
  "Previous experience",
  "Certificates",
  "Archived certificates",
  "Medical reports",
  "Flag documents",
  "Training",
  "Sailing history",
  "Review",
];

const Crew = () => (
  <>
    <Title title="Second Engineer, CREW-1042" text="Registration progress">
      <Pill tone="green" at={2.6}>Ready for review</Pill>
    </Title>
    <div className={styles.card} style={{ marginBottom: 12 }}>
      <div className={styles.bar}>
        <i style={{ width: "100%", background: "var(--ui)", animationDuration: "2.4s" }} />
      </div>
    </div>
    <ul className={styles.sections}>
      {recordSections.map((section, i) => (
        <li key={section}>
          <svg className={styles.tick} viewBox="0 0 20 20" style={delay(0.2 + i * 0.19)} aria-hidden="true">
            <circle cx="10" cy="10" r="10" />
            <path d="m5.500 10 3 3 6-6" />
          </svg>
          {section}
        </li>
      ))}
    </ul>
  </>
);

const history = [
  ["Signed on, MV Example 1", "14 Sep 2026, crew change"],
  ["Contract approved", "08 Sep 2026, contracts"],
  ["Certificate renewed: Advanced Fire Fighting", "21 Aug 2026, documents"],
  ["Appraisal finalised", "02 Jul 2026, appraisals"],
  ["Signed off, MV Example 3", "30 Jun 2026, crew change"],
  ["Employment activated", "11 Jan 2026, recruitment"],
];

const Employees = () => (
  <>
    <Title title="Employee history" text="Chief Officer, CREW-1017">
      <Pill tone="green">Active</Pill>
    </Title>
    <div className={styles.card}>
      <ol className={styles.time}>
        {history.map(([event, detail], i) => (
          <li key={event} style={delay(i * 0.14)}>
            {event}
            <small>{detail}</small>
          </li>
        ))}
      </ol>
    </div>
  </>
);

const pipeline = [
  { stage: "Applied", ranks: ["Third Officer", "Bosun", "Cook"] },
  { stage: "CV screening", ranks: ["Fourth Engineer", "Able Seaman"] },
  { stage: "Interview", ranks: ["Second Officer"] },
  { stage: "Medical", ranks: ["Third Engineer"] },
  { stage: "Selected", ranks: ["Chief Engineer"] },
];
const shipTypes = ["Bulk carrier", "Gas tanker", "Container"];

const Recruitment = () => (
  <>
    <Title title="Recruitment pipeline" text="8 candidates in progress" />
    <div className={styles.scroll}>
      <div className={styles.board}>
        {pipeline.map(({ stage, ranks }, i) => {
          const selected = stage === "Selected";
          return (
            <div key={stage}>
              <h4>
                {stage}
                <span>{ranks.length}</span>
              </h4>
              {ranks.map((rank, j) => (
                <div key={rank} className={`${styles.candidate} ${selected ? styles.hired : ""}`} style={delay(0.1 + i * 0.16 + j * 0.1)}>
                  {rank}
                  <small>{shipTypes[(i + j) % 3]}</small>
                  {selected && <Pill tone="teal" at={1.3}>Hire</Pill>}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  </>
);

// `from` and `length` are percentages of the six months shown.
const rotations: { rank: string; bars: { from: number; length: number; label: string; tone: Tone }[] }[] = [
  { rank: "Master", bars: [{ from: 0, length: 46, label: "Onboard", tone: "teal" }, { from: 46, length: 54, label: "Reliever planned", tone: "blue" }] },
  { rank: "Chief Officer", bars: [{ from: 0, length: 72, label: "Onboard", tone: "teal" }, { from: 72, length: 28, label: "Planned", tone: "blue" }] },
  { rank: "Second Officer", bars: [{ from: 0, length: 3, label: "", tone: "red" }, { from: 3, length: 97, label: "Joins 06 Jan", tone: "blue" }] },
  { rank: "Chief Engineer", bars: [{ from: 0, length: 18, label: "Onboard", tone: "teal" }, { from: 18, length: 82, label: "No reliever planned", tone: "red" }] },
  { rank: "Second Engineer", bars: [{ from: 0, length: 60, label: "Onboard", tone: "teal" }, { from: 60, length: 40, label: "Reliever planned", tone: "blue" }] },
  { rank: "Bosun", bars: [{ from: 0, length: 88, label: "Onboard", tone: "teal" }, { from: 88, length: 12, label: "Plan", tone: "blue" }] },
];

const CrewPlanner = () => (
  <>
    <Title title="Crew planner" text="MV Example 2, January to June 2027">
      <Pill tone="red" at={1.4}>1 relief to plan</Pill>
    </Title>
    <div className={`${styles.card} ${styles.scroll}`}>
      <div className={styles.gantt}>
        <div className={styles.months}>
          <span />
          <span>
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </span>
        </div>
        {rotations.map(({ rank, bars }, i) => (
          <div key={rank}>
            <b>{rank}</b>
            <div className={styles.track}>
              {bars.map((bar, j) => (
                <i
                  key={bar.from}
                  className={styles[bar.tone]}
                  style={{
                    left: `${bar.from}%`,
                    width: `calc(${bar.length}% - 3px)`,
                    padding: bar.label ? undefined : 0,
                    ...delay(i * 0.1 + j * 0.4),
                  }}
                >
                  {bar.label}
                </i>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </>
);

const onboard = <Pill tone="green">Onboard</Pill>;

const VesselCrew = () => (
  <>
    <Title title="Vessel crew" text="MV Example 1">
      <Pill tone="teal">24 onboard</Pill>
    </Title>
    <Table
      head={["Crew", "Rank", "Signed on", "Planned off", "Status"]}
      rows={[
        ["CREW-1008", "Master", "14 Sep 2026", "14 Mar 2027", onboard],
        ["CREW-1017", "Chief Officer", "14 Sep 2026", "14 Mar 2027", onboard],
        ["CREW-1031", "Chief Engineer", "02 Aug 2026", "02 Feb 2027", onboard],
        ["CREW-1042", "Second Engineer", "20 Oct 2026", "20 Apr 2027", onboard],
        ["CREW-1066", "Bosun", "05 Nov 2026", "05 May 2027", onboard],
        ["CREW-1090", "Third Officer", "Planned", "10 Jul 2027", <Pill key="joins" tone="blue">Joins 10 Jan</Pill>],
      ]}
    />
  </>
);

const changeSides = [
  { title: "Signing off", crewId: "CREW-1023", noteLabel: "Reason", note: "Planned rotation" },
  { title: "Signing on", crewId: "CREW-1058", noteLabel: "Validation", note: "Documents ready" },
];
const changeProgress = ["Requested", "Reliever proposed", "Documents verified", "Approval pending", "Approved", "Ready to move"];

const CrewChange = () => (
  <>
    <Title title="Crew change CC-0027" text="MV Example 4, Singapore">
      <Pill tone="green" at={3}>Ready to move</Pill>
    </Title>
    <div className={`${styles.swap} ${styles.row}`}>
      {changeSides.map((side, i) => (
        <Fragment key={side.title}>
          {i > 0 && (
            <svg viewBox="0 0 56 56" aria-hidden="true">
              <circle cx="28" cy="28" r="26" fill="#cdf5ec" />
              <path d="M14 22h24l-6-6M42 34H18l6 6" fill="none" stroke="#0b6458" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          <div className={styles.card} style={delay(i * 0.3)}>
            <h4>{side.title}</h4>
            <div className={styles.facts}>
              <span>Rank<b>Chief Engineer</b></span>
              <span>Crew ID<b>{side.crewId}</b></span>
              <span>Planned<b>02 Jan 2027</b></span>
              <span>{side.noteLabel}<b>{side.note}</b></span>
            </div>
          </div>
        </Fragment>
      ))}
    </div>
    <div className={styles.card}>
      <h4>Progress</h4>
      <ol className={styles.progress}>
        {changeProgress.map((step, i) => (
          <li key={step} style={delay(0.4 + i * 0.45)}>{step}</li>
        ))}
      </ol>
    </div>
    <div className={`${styles.row} ${styles.cols3}`} style={{ margin: "12px 0 0" }}>
      <Kpi value="24 / 24" label="Crew after change" tone="green" icon="crew" at={0.5} />
      <Kpi value="1" label="Travel group" tone="blue" icon="plane" at={0.7} />
      <Kpi value="1" label="Approval recorded" tone="purple" icon="certificate" at={0.9} />
    </div>
  </>
);

const TravelGroups = () => (
  <>
    <Title title="Travel group CTG-0114" text="MV Example 2, joining, 3 crew">
      <Pill tone="blue">Planning</Pill>
    </Title>
    <div className={`${styles.row} ${styles.cols2}`}>
      <div className={styles.card}>
        <h4>Group arrangements</h4>
        <Booking icon="bed" title="Hotel, Singapore" text="05 to 06 Jan, 3 crew" status="Confirmed" at={0.1} />
        <Booking icon="car" title="Airport taxi" text="05 Jan, 3 crew" status="Confirmed" at={0.3} />
        <Booking icon="ship" title="Transfer to vessel" text="06 Jan, 3 crew" status="Pending" at={0.5} />
      </div>
      <div className={styles.card}>
        <h4>Individual flights</h4>
        <Booking icon="plane" title="Mumbai to Singapore" text="Third Engineer" status="Confirmed" at={0.2} />
        <Booking icon="plane" title="Manila to Singapore" text="Second Officer" status="Confirmed" at={0.4} />
        <Booking icon="plane" title="Kochi to Singapore" text="Bosun" status="Pending" at={0.6} />
      </div>
    </div>
    <div className={styles.card}>
      <h4>Documents for the Bosun</h4>
      <Pill tone="green" at={0.8}>Passport received</Pill> <Pill tone="green" at={1}>Medical received</Pill>{" "}
      <Pill tone="yellow" at={1.2}>Visa required</Pill>
    </div>
  </>
);

const Medical = () => (
  <>
    <Title title="Medical certificates" text="148 crew" />
    <div className={styles.card} style={{ marginBottom: 12 }}>
      <h4>Fleet status</h4>
      <div className={styles.stack}>
        <span className={styles.green} style={{ flex: "142", ...delay(0.1) }}>142 valid</span>
        <span className={styles.yellow} style={{ flex: "4 0 30px", ...delay(0.5) }}>4</span>
        <span className={styles.red} style={{ flex: "2 0 26px", ...delay(0.8) }}>2</span>
      </div>
    </div>
    <Table
      head={["Crew", "Rank", "Certificate", "Expires", "Status"]}
      rows={[
        ["CREW-1023", "Chief Engineer", "Medical fitness", "04 Dec 2026", <Pill key="s" tone="red">Expired</Pill>],
        ["CREW-1066", "Bosun", "Medical fitness", "19 Jan 2027", <Pill key="s" tone="yellow">Expires soon</Pill>],
        ["CREW-1008", "Master", "Medical fitness", "22 Aug 2027", <Pill key="s" tone="green">Valid</Pill>],
        ["CREW-1042", "Second Engineer", "Medical fitness", "10 Nov 2027", <Pill key="s" tone="green">Valid</Pill>],
      ]}
    />
  </>
);

const Certificates = () => (
  <>
    <Title title="Certificate compliance" text="Second Engineer, CREW-1042, gas tanker">
      <Pill tone="yellow" at={1.5}>Action needed</Pill>
    </Title>
    <div className={`${styles.row} ${styles.cols3}`}>
      <Kpi value={7} label="Valid" tone="green" icon="certificate" />
      <Kpi value={1} label="Under review" tone="purple" icon="certificate" at={0.15} />
      <Kpi value={1} label="Missing" tone="red" icon="warning" at={0.3} />
    </div>
    <Table
      head={["Certificate", "Requirement", "Expires", "Status"]}
      rows={[
        ["Basic Safety Training", "Mandatory", "18 May 2029", <Pill key="s" tone="green">Valid</Pill>],
        ["Advanced Fire Fighting", "Mandatory", "21 Aug 2031", <Pill key="s" tone="green">Valid</Pill>],
        ["Gas Tanker Advanced Training", "Mandatory", "09 Feb 2030", <Pill key="s" tone="purple" at={0.6}>Under review</Pill>],
        ["High Voltage Training", "Conditional", "Not uploaded", <Pill key="s" tone="red" at={0.9}>Missing</Pill>],
      ]}
    />
  </>
);

const ratings = [
  { name: "Safety awareness", score: 5 },
  { name: "Watchkeeping", score: 4 },
  { name: "Job knowledge", score: 4 },
  { name: "Teamwork", score: 5 },
  { name: "Communication", score: 4 },
];

const Appraisals = () => (
  <>
    <Title title="Crew appraisal" text="Third Officer, end of contract">
      <Pill tone="blue" at={2}>Submitted for review</Pill>
    </Title>
    <div className={styles.card}>
      {ratings.map(({ name, score }, i) => (
        <div key={name} className={styles.question}>
          <span>{name}</span>
          <div className={styles.rate} role="img" aria-label={`${score} out of 5`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className={n <= score ? styles.on : undefined} style={delay(0.15 + i * 0.3 + n * 0.04)}>
                {n}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
    <div className={styles.card} style={{ marginTop: 12 }}>
      <h4>Average rating</h4>
      <div className={styles.bar}>
        <i style={{ width: "88%", background: "var(--ui)", ...delay(1.4) }} />
      </div>
      <p style={{ marginTop: 8, fontSize: 13 }}>4.4 out of 5</p>
    </div>
  </>
);

const reasons = [
  { reason: "Planned rotation", count: 27 },
  { reason: "Contract completion", count: 8 },
  { reason: "Medical", count: 4 },
  { reason: "Leave", count: 3 },
];

const Reports = () => (
  <>
    <Title title="Crew change reports" text="Last 90 days">
      <span>
        <Pill tone="neutral">CSV</Pill> <Pill tone="teal">XLSX</Pill>
      </span>
    </Title>
    <div className={`${styles.row} ${styles.cols4}`}>
      <Kpi value={42} label="Total" tone="blue" icon="ship" />
      <Kpi value={31} label="Completed" tone="green" icon="certificate" at={0.1} />
      <Kpi value={9} label="Active" tone="teal" icon="ship" at={0.2} />
      <Kpi value={2} label="Cancelled" tone="red" icon="warning" at={0.3} />
    </div>
    <div className={styles.card}>
      <h4>Changes by reason</h4>
      {reasons.map(({ reason, count }, i) => (
        <div key={reason} className={styles.manning} style={{ gridTemplateColumns: "150px minmax(0,1fr) 40px" }}>
          <span>{reason}</span>
          <div className={styles.bar}>
            <i style={{ width: `${(count / 27) * 100}%`, background: "var(--ui)", ...delay(0.3 + i * 0.15) }} />
          </div>
          <b>{count}</b>
        </div>
      ))}
    </div>
  </>
);

type Item = {
  name: string;
  icon: IconName;
  title: string;
  text: string;
  points: string[];
  Screen: () => ReactNode;
};

const items: Item[] = [
  {
    name: "Dashboard",
    icon: "dash",
    title: "One view of the whole crew operation",
    text: "Workforce, manning and deadlines across every vessel.",
    points: ["Onboard, available and on-leave crew", "Manning status for each vessel", "Reliefs, expiries and reviews needing action"],
    Screen: Dashboard,
  },
  {
    name: "Crew",
    icon: "crew",
    title: "A complete record for every seafarer",
    text: "Registration is guided section by section, then reviewed before submission.",
    points: ["Identity, family and emergency contacts", "Certificates, medical, flag and training records", "Sea service with your fleet and others"],
    Screen: Crew,
  },
  {
    name: "Employees",
    icon: "id",
    title: "Employment history that explains itself",
    text: "Every change is recorded with its date, reason and user.",
    points: ["Active, suspended and inactive employment", "A reason required for each status change", "Filter history by contract, crew change or document"],
    Screen: Employees,
  },
  {
    name: "Recruitment",
    icon: "bag",
    title: "From application to employment on one board",
    text: "Candidates move through the hiring stages your company defines.",
    points: ["Configurable screening and interview stages", "Filter candidates by rank and nationality", "Hired candidates become active crew"],
    Screen: Recruitment,
  },
  {
    name: "Crew Planner",
    icon: "calendar",
    title: "Rotations and reliefs, planned ahead",
    text: "Match available crew to each vessel, rank and joining date.",
    points: ["Manning requirement shown while you plan", "Relief date set from the contract length", "Plans feed crew changes and travel groups"],
    Screen: CrewPlanner,
  },
  {
    name: "Vessel Crew",
    icon: "anchor",
    title: "Who is on board, on every vessel",
    text: "The current crew list, with sign-on and sign-off recorded in place.",
    points: ["Onboard, planned, completed and cancelled", "Search by name, crew code or rank", "Actual dates and ports kept on record"],
    Screen: VesselCrew,
  },
  {
    name: "Crew Change",
    icon: "ship",
    title: "Outgoing and incoming crew, side by side",
    text: "One record carries the relief from first request to handover.",
    points: ["Documents, manning and approval in one place", "Emergency, medical or planned reliefs", "A dated history of every status change"],
    Screen: CrewChange,
  },
  {
    name: "Travel Groups",
    icon: "plane",
    title: "Travel arranged by group, tracked by person",
    text: "Groups are created from planned joiners and crew changes.",
    points: ["Shared hotels, taxis and transfers", "Individual flights and booking files", "Passport, visa and medical needs per traveller"],
    Screen: TravelGroups,
  },
  {
    name: "Medical",
    icon: "medical",
    title: "Medical fitness, visible at a glance",
    text: "Updated from each crew record, with status by expiry date.",
    points: ["Valid, expiring soon and expired", "Certificate and issuing authority on file", "Open the source document from the list"],
    Screen: Medical,
  },
  {
    name: "Certificates",
    icon: "certificate",
    title: "Certificate compliance by rank and vessel type",
    text: "Each record is checked against the rules you configure.",
    points: ["Missing, expiring and under-review certificates", "Remarks sent to the crew member", "Renewals linked to the original certificate"],
    Screen: Certificates,
  },
  {
    name: "Appraisals",
    icon: "clipboard",
    title: "Appraisals matched to the role",
    text: "The right template opens from the rank, department and vessel type.",
    points: ["Weighted scoring where required", "Draft, review, correction and approval", "A PDF copy for the crew file"],
    Screen: Appraisals,
  },
  {
    name: "Reports",
    icon: "chart",
    title: "Crew change performance, ready to export",
    text: "Filter by vessel, rank, status, reason and date.",
    points: ["Active, completed, deferred and cancelled", "Approvals, shortages and open travel", "Download as CSV or Excel"],
    Screen: Reports,
  },
];

/* ---------- The workspace ---------- */

const arrowSteps: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** The clickable AquaCrew workspace. On wide screens it moves to the next item every 6 s until the visitor uses it. */
export default function Workspace() {
  const [current, setCurrent] = useState(0);
  const [touched, setTouched] = useState(false);
  const { paused, reduced } = useMotion();
  const appRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const autoPlay = !paused && !reduced && !touched;

  useEffect(() => {
    if (!autoPlay || !appRef.current) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.3 });
    observer.observe(appRef.current);
    const timer = setInterval(() => {
      if (visible && window.innerWidth > 960) setCurrent((i) => (i + 1) % items.length);
    }, 6000);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [autoPlay]);

  // On narrow screens the menu is a sideways list: keep the open item in view.
  useEffect(() => {
    const list = tabsRef.current;
    const tab = list?.children[current] as HTMLElement | undefined;
    if (list && tab && list.scrollWidth > list.clientWidth) list.scrollLeft = tab.offsetLeft - list.offsetLeft - 12;
  }, [current]);

  const open = (index: number) => {
    setTouched(true);
    setCurrent(index);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = arrowSteps[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (current + step + items.length) % items.length;
    open(next);
    (tabsRef.current?.children[next] as HTMLElement).focus();
  };

  const { name, title, text, points, Screen } = items[current];

  return (
    <>
      <div ref={appRef} className={styles.app}>
        <div className={styles.side}>
          <Image src="/aquanova-logo-light.webp" alt="" width={128} height={22} />
          <b>Workspace</b>
          <div ref={tabsRef} role="tablist" aria-label="Workspace areas" onKeyDown={onKeyDown}>
            {items.map((item, i) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                id={`workspace-tab-${i}`}
                aria-controls="workspace-screen"
                aria-selected={i === current}
                tabIndex={i === current ? 0 : -1}
                onClick={() => open(i)}
              >
                <Icon name={item.icon} />
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.main}>
          <div className={styles.crumb}>
            <span>Crewing /</span>
            <b>{name}</b>
            <div className={styles.switch} aria-hidden="true">
              <span>AquaPro</span>
              <span className={styles.on}>AquaCrew</span>
            </div>
          </div>
          {/* playOnce: "Pause motion" shows the finished screen instead of freezing it half-way. */}
          <div
            className={`${styles.screen} ${aquapro.playOnce}`}
            id="workspace-screen"
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`workspace-tab-${current}`}
            onPointerDown={() => setTouched(true)}
          >
            <Screen key={name} />
          </div>
        </div>
      </div>
      <div className={styles.under}>
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <ul>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
