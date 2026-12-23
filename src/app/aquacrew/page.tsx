import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Footer from "@/app/landing-page/components/footer";
import MotionProvider from "@/app/aquapro/components/MotionProvider";
import { absoluteUrl, gmailUrl } from "@/app/aquapro/links";
import { body } from "@/components/site/fonts";
import { pageScale } from "@/components/site/layout";
import SiteHeader from "@/components/site/SiteHeader";
import { CONTACT_DETAILS, ROUTES } from "@/utils/constants";
import styles from "./components/aquacrew.module.css";
import CertificateRules from "./components/CertificateRules";
import PlayOnView from "./components/PlayOnView";
import Workspace from "./components/Workspace";
import { delay } from "./delay";

const title = "AquaCrew by Aquanova";
const description = "Crew planning, crew changes, compliance and payroll in one connected workspace for office, vessel and crew.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl(ROUTES.aquacrew) },
  openGraph: { title, description, url: absoluteUrl(ROUTES.aquacrew), siteName: "Aquanova", type: "website" },
};

/* ---------- Content ---------- */

const changeSteps = [
  { title: "Propose the reliever", text: "Match a joiner to the outgoing rank, or fill a vacant position.", status: "Reliever proposed", tone: styles.blue },
  { title: "Verify and approve", text: "Review documents and vessel manning, then record the approval decision.", status: "Approved", tone: styles.yellow },
  { title: "Coordinate travel", text: "Bookings made in the travel group appear in the crew change record.", status: "Ready to move", tone: styles.purple },
  { title: "Sign on and hand over", text: "Record actual dates and ports, then close the handover with confirmations.", status: "Completed", tone: styles.green },
];

const plannerViews = [
  { term: "Assignments", text: "Onboard, planned, completed and cancelled" },
  { term: "Relief board", text: "Reliefs ranked by urgency, with Find Reliever" },
  { term: "Manning gaps", text: "Current and upcoming shortages by rank" },
  { term: "Fleet", text: "Minimum, required and actual crew by vessel" },
  { term: "Attention", text: "Reminders to acknowledge and resolve" },
];

const reliefBoard = [
  { urgency: "Overdue", action: "Act now", count: 1, tone: styles.red },
  { urgency: "Critical", days: "0 to 7 days", action: "Confirm travel", count: 2, tone: styles.orange },
  { urgency: "Due soon", days: "8 to 14 days", action: "Verify documents", count: 3, tone: styles.yellow },
  { urgency: "Upcoming", days: "15 to 30 days", action: "Assign the reliever", count: 6, tone: styles.blue },
  { urgency: "Normal", days: "31 days or more", action: "On plan", count: 84, tone: styles.green },
];

const ruleTypes = [
  { term: "Mandatory", text: "Highlighted as a blocker when missing" },
  { term: "Conditional", text: "Shown as a warning when missing" },
  { term: "Renewals", text: "The original certificate stays on file" },
];

const payQuestions = [
  { question: "What should they earn?", answer: "Contracts built from wage scales by rank and experience." },
  { question: "What did they earn this month?", answer: "Payroll by vessel, with exceptions listed before submission." },
  { question: "What was taken or sent home?", answer: "Cash advances and family allotments, deducted automatically." },
  { question: "What is still owed?", answer: "A running wage balance, closed by the final settlement." },
];

// Sample balance of wages in USD: 1,240 + 2,850 - 930 = 3,160. Each bar runs from `from` to `to`.
const balance = [
  { name: "Opening balance", note: "Carried forward", amount: "1,240", from: 0, to: 1240, colour: "#7fa9bb" },
  { name: "Earnings", note: "Wages and allowances", amount: "+ 2,850", from: 1240, to: 4090, colour: "#2fd0ae" },
  { name: "Deductions", note: "Advances, allotments", amount: "− 930", from: 3160, to: 4090, colour: "#ff9670" },
  { name: "Closing balance", note: "Owed to the seafarer", amount: "3,160", from: 0, to: 3160, colour: "#41c4e6" },
];
const barHeight = (amount: number) => (amount / 4700) * 100;

const accountExtras = [
  { title: "Payslips and exports", text: "PDF payslips and an Excel payroll workbook" },
  { title: "Vessel cash book", text: "Multi-currency balances, checked against counted cash" },
  { title: "Controlled approval", text: "Optional separation between preparer and approver" },
];

const vesselCounts = [
  { count: 24, label: "Required", tone: styles.blue },
  { count: 22, label: "Onboard", tone: styles.teal },
  { count: 2, label: "Planned", tone: styles.purple },
  { count: 2, label: "Gaps", tone: styles.yellow },
];
const assignedCrew = [
  { rank: "Master", status: "Onboard", tone: styles.green, date: "Off 14 Mar" },
  { rank: "Chief Engineer", status: "Onboard", tone: styles.green, date: "Off 02 Feb" },
  { rank: "Second Officer", status: "Planned", tone: styles.blue, date: "Joins 06 Jan" },
];
const crewPortalCards = [
  { label: "Next vessel", value: "MV Example 2", status: "Ready to move", tone: styles.purple },
  { label: "Flight, 05 Jan", value: "To Singapore", status: "Confirmed", tone: styles.green },
  { label: "Certificates", value: "9 of 9 valid", status: "Valid", tone: styles.green },
  { label: "November payslip", value: "Approved", status: "Download", tone: styles.teal },
];

const configuration = [
  { title: "Fleet and manning", points: ["Vessels and vessel types", "Crew ranks and departments", "Minimum and required manning", "Vessel-specific overrides"] },
  { title: "Compliance", points: ["Certificate rules by rank", "Crew certificate catalogue", "Medical certificates", "Flag states and documents"] },
  { title: "People", points: ["Recruitment stages", "Appraisal templates by rank", "Company-wide appraisal form", "Vessel portal access"] },
  { title: "Accounts", points: ["Wage scales, allowances, benefits", "Pay components", "Payroll policies", "Currencies and exchange rates"] },
];

const roles = [
  { name: "Crewing Managers", text: "See reliefs, gaps and approvals across the fleet." },
  { name: "Recruitment Teams", text: "Move candidates from application to employment." },
  { name: "Travel Coordinators", text: "Manage flights, hotels and transfers by group." },
  { name: "Crew Accounts", text: "Prepare, review and close payroll by vessel." },
  { name: "Masters", text: "Record sign-on, sign-off and cash on board." },
  { name: "Seafarers", text: "Keep their own records current from the portal." },
];

/* ---------- Parts ---------- */

const Definitions = ({ items }: { items: { term: string; text: string }[] }) => (
  <dl className={styles.definitions}>
    {items.map(({ term, text }) => (
      <div key={term}>
        <dt>{term}</dt>
        <dd>{text}</dd>
      </div>
    ))}
  </dl>
);

const containerColours = ["#41c4e6", "#e0b04a", "#136281", "#f0683c", "#dfe9ef"];
const containers = Array.from({ length: 13 }, (_, x) =>
  Array.from({ length: 2 + ((x * 7) % 3) }, (_, y) => ({ x: x * 71 - 6, y: 194 - y * 37, colour: containerColours[(x * 3 + y * 2) % 5] })),
).flat();
const cabinWindows = Array.from({ length: 16 }, (_, i) => {
  const row = Math.floor(i / 4);
  const column = i % 4;
  return { x: 962 + column * 27, y: 112 + row * 28, lit: (row * 5 + column * 3) % 4 !== 0 };
});

/** The crew change scene: joiners walk up the gangway while the crew they relieve go ashore. */
const CrewChangeScene = () => (
  <svg className={styles.scene} viewBox="0 0 1600 440" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="Crew walk up the gangway to join a container ship while the crew they relieve go ashore">
    <defs>
      <linearGradient id="crew-sea" x2="0" y2="1"><stop stopColor="#0f6d95" /><stop offset="1" stopColor="#013a63" /></linearGradient>
      <linearGradient id="crew-hull" x2="0" y2="1"><stop stopColor="#e0603a" /><stop offset="1" stopColor="#a83a22" /></linearGradient>
      <g id="crew-member"><g className={styles.walk}><path d="M-3-12 -5 0M3-12 5 0" stroke="#0b2238" strokeWidth="4" strokeLinecap="round" /><rect x="-6" y="-29" width="12" height="19" rx="4" /><circle cy="-34" r="5" fill="#d9a47c" /><path d="M-6.500-35a6.500 6.500 0 0 1 13 0z" fill="#fff" /><rect x="6" y="-22" width="8" height="12" rx="2" fill="#0b2238" /></g></g>
    </defs>
    <g className={styles.plane} fill="#cfe6f3"><path d="M0 0q8-7 20-7h62l14-17h9l-6 18q9 1 9 6t-9 6H64L40 30H30L42 6H18Q6 6 0 0z" /><path d="M116 0h150" stroke="#cfe6f3" strokeWidth="3" opacity=".35" /></g>
    <g fill="#0a4b74"><path d="M1330 330V110h10v220zM1390 330V110h10v220zM1210 104h260v12h-260zM1335 116 1370 60h8l24 56h-10l-18-42-28 42z" /><path d="M1480 330v-90h120v90z" /></g>
    <path d="M0 372h1600v68H0z" fill="#0f6d95" />
    <g className={styles.swell}>
      {containers.map(({ x, y, colour }) => (
        <path key={`${x} ${y}`} d={`M${x} ${y}h67v33h-67z`} fill={colour} />
      ))}
      <path d="M948 230V92h156v138z" fill="#f3f8fb" /><path d="M1072 92h32v138h-32z" fill="#cfdfe8" />
      <path d="M926 70h188v24H926z" fill="#fff" /><path d="M934 76h140v11H934z" fill="#0b3a5c" />
      <path d="M1052 70V22h40v48z" fill="#f0683c" /><path d="M1052 34h40v10h-40z" fill="#fff" />
      <path d="M990 70V34M976 44h28" stroke="#fff" strokeWidth="4" />
      {cabinWindows.map(({ x, y, lit }) => (
        <path key={`${x} ${y}`} d={`M${x} ${y}h16v14h-16z`} fill={lit ? "#ffd98a" : "#26475f"} />
      ))}
      <path d="M-20 230h1158l-20 160H-20z" fill="url(#crew-hull)" /><path d="M-20 350h1143l-5 40H-20z" fill="#6f2114" /><path d="M-20 230h1158l-1.500 12H-20z" fill="#ff9670" />
      <path d="M-20 222H940" stroke="#fff" strokeWidth="2" strokeDasharray="2 14" />
    </g>
    <path className={styles.wave} d="M-10 390q20-12 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V440H-10z" fill="url(#crew-sea)" />
    <path d="M1112 234 1268 334" stroke="#dfe9ef" strokeWidth="9" /><path d="M1112 208 1268 308M1112 234v-26M1151 259v-26M1190 284v-26M1229 309v-26M1268 334v-26" stroke="#dfe9ef" strokeWidth="3" fill="none" />
    <path d="M1246 330h354v110h-354z" fill="#8fa7b5" /><path d="M1246 330h354v10h-354z" fill="#d5e0e6" /><path d="M1262 340h22v40h-22zM1382 340h22v40h-22zM1502 340h22v40h-22z" fill="#5f7a8a" />
    {[0, 1, 2].map((i) => (
      // --rx is where the joiner stands when the visitor prefers reduced motion.
      <g key={i} className={styles.joiner} style={{ ...delay(i * -4.6), "--rx": `${1330 + i * 50}px` } as CSSProperties}>
        <use href="#crew-member" fill="#2fd0ae" />
      </g>
    ))}
    {[0, 1].map((i) => (
      <g key={i} className={styles.leaver} style={delay(-2.4 - i * 7)}>
        <use href="#crew-member" fill="#f0683c" />
      </g>
    ))}
    <g><path d="M1490 326v-52q0-8 8-8h88q14 0 20 18v42z" fill="#31c4f5" /><path d="M1500 276h26v20h-26zM1532 276h26v20h-26zM1564 276h22l10 20h-32z" fill="#0b3a5c" /><circle cx="1516" cy="326" r="10" fill="#0b2238" /><circle cx="1580" cy="326" r="10" fill="#0b2238" /></g>
  </svg>
);

/** Decoration: a dashed voyage between two ports, beside the crew change heading. */
const VoyageRoute = () => (
  <svg className={styles.route} viewBox="0 0 440 170" aria-hidden="true">
    <path className={styles.routeLine} d="M30 132C110 20 190 150 270 84S380 30 410 40" stroke="#2fd0ae" strokeWidth="3" strokeLinecap="round" />
    <circle cx="30" cy="132" r="20" fill="#2fd0ae" opacity="0.18" />
    <circle cx="30" cy="132" r="8" fill="#2fd0ae" />
    <circle cx="410" cy="40" r="20" fill="#ff9670" opacity="0.2" />
    <circle cx="410" cy="40" r="8" fill="#ff9670" />
    {/* The ship under way */}
    <circle cx="220" cy="103" r="30" fill="#0d3448" stroke="#41c4e6" strokeWidth="2" />
    <path d="M203 105h34l-6 11h-22zM210 105v-9h17v9M219 96v-8" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Decoration: a compass rose and sea lines, behind the crew accounts. */
const SeaChart = () => (
  <>
    <svg className={styles.compass} viewBox="0 0 460 460" stroke="#7fdcfb" aria-hidden="true">
      <circle cx="230" cy="230" r="226" />
      <circle cx="230" cy="230" r="204" strokeWidth="14" strokeDasharray="1.500 16.300" />
      <circle cx="230" cy="230" r="150" />
      <circle cx="230" cy="230" r="70" />
      <path d="m230 40 26 164 164 26-164 26-26 164-26-164-164-26 164-26z" strokeWidth="1.5" />
      <path d="m120 120 84 84M340 120l-84 84M120 340l84-84M340 340l-84-84" />
    </svg>
    <svg className={styles.seaLines} viewBox="0 0 1360 150" preserveAspectRatio="none" stroke="#41c4e6" strokeWidth="1.5" aria-hidden="true">
      {[30, 62, 94, 126].map((y) => (
        <path key={y} d={`M0 ${y}q85-34 170 0t170 0t170 0t170 0t170 0t170 0t170 0t170 0`} />
      ))}
    </svg>
  </>
);

/* ---------- Page ---------- */

export default function AquacrewPage() {
  return (
    <>
      <SiteHeader />

      <MotionProvider>
        <main className={`${body.className} ${pageScale} ${styles.page}`}>
          <section className={styles.hero}>
            <div className={styles.wrap}>
              <p className={styles.eyebrow}>AquaCrew: integrated crew management</p>
              <h1>
                Your entire crew operation. <em>One workspace.</em>
              </h1>
              <div className={styles.intro}>
                <p>
                  Plan reliefs, manage crew changes, monitor certificates and run payroll from one connected system for the office, the
                  vessel and the seafarer.
                </p>
                <div className={styles.acts}>
                  <a className={`${styles.btn} ${styles.alt}`} href="#workspace">
                    Explore the workspace
                  </a>
                </div>
              </div>
              <div id="workspace" className={styles.anchor}>
                <Workspace />
                <p className={styles.note} style={{ marginTop: 14 }}>
                  Sample data. Select any item in the menu to see it.
                </p>
              </div>
            </div>
          </section>

          {/* Crew change */}
          <section className={styles.deepBand}>
            <div className={styles.deep}>
              <VoyageRoute />
              <h2>Every crew change, managed from request to handover</h2>
              <p className={styles.lead}>
                The seafarer leaving and the seafarer joining are linked by rank in one record, with documents, travel and approvals
                alongside.
              </p>
              <div className={styles.scenebox}>
                <CrewChangeScene />
              </div>
              <ol className={styles.steps}>
                {changeSteps.map((step, i) => (
                  // One 16 s loop highlights the steps in turn, 4 s each.
                  <li key={step.title} style={delay(i === 0 ? 0 : i * 4 - 16)}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <span className={`${styles.pill} ${step.tone}`}>{step.status}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Crew planner */}
          <section className={styles.band}>
            <div className={`${styles.wrap} ${styles.split}`}>
              <div>
                <h2>See every relief before it becomes a gap</h2>
                <p className={styles.lead}>
                  The Crew Planner compares each vessel&apos;s manning requirement with who is on board and who is due to join.
                </p>
                <Definitions items={plannerViews} />
              </div>
              <div>
                <PlayOnView>
                  <ol className={styles.relief}>
                    {reliefBoard.map((r, i) => (
                      <li key={r.urgency}>
                        <span>
                          {r.urgency}
                          {r.days && <small>{r.days}</small>}
                        </span>
                        <span className={`${styles.action} ${r.tone}`} style={delay(0.1 + i * 0.15)}>
                          {r.action}
                        </span>
                        <b>{r.count}</b>
                      </li>
                    ))}
                  </ol>
                </PlayOnView>
                <p className={styles.note} style={{ marginTop: 14 }}>
                  Relief board, sample data
                </p>
              </div>
            </div>
          </section>

          {/* Certificate rules */}
          <section className={`${styles.band} ${styles.grey}`}>
            <div className={`${styles.wrap} ${styles.split} ${styles.flip}`}>
              <CertificateRules />
              <div>
                <h2>Set the certificate rule once. Check every seafarer against it.</h2>
                <p className={styles.lead}>
                  Define what each rank needs on each vessel type. AquaCrew then shows what is valid, under review, expiring, expired or
                  missing on every crew record.
                </p>
                <Definitions items={ruleTypes} />
              </div>
            </div>
          </section>

          {/* Crew accounts */}
          <section className={styles.deepBand}>
            <div className={styles.deep}>
              <SeaChart />
              <h2>Crew accounts, from contract to final settlement</h2>
              <p className={styles.lead}>
                Contracts, days on board, advances and allotments feed one monthly payroll for each vessel.
              </p>
              <div className={styles.accounts}>
                <ol className={styles.ask}>
                  {payQuestions.map(({ question, answer }) => (
                    <li key={question}>
                      <h3>{question}</h3>
                      <p>{answer}</p>
                    </li>
                  ))}
                </ol>
                <div>
                  <PlayOnView>
                    <div className={styles.balance}>
                      {balance.map((bar, i) => (
                        <div key={bar.name}>
                          <i
                            style={{
                              bottom: `${barHeight(bar.from)}%`,
                              height: `${barHeight(bar.to - bar.from)}%`,
                              background: bar.colour,
                              ...delay(i * 0.35),
                            }}
                          />
                          <b style={{ bottom: `calc(${barHeight(bar.to)}% + 6px)` }}>{bar.amount}</b>
                        </div>
                      ))}
                    </div>
                  </PlayOnView>
                  <div className={styles.balanceLabels}>
                    {balance.map(({ name, note }) => (
                      <span key={name}>
                        {name}
                        <small>{note}</small>
                      </span>
                    ))}
                  </div>
                  <p className={styles.note} style={{ marginTop: 16 }}>
                    One seafarer, one month, in USD. Sample data.
                  </p>
                </div>
              </div>
              <ul className={styles.also}>
                {accountExtras.map((extra) => (
                  <li key={extra.title}>
                    <b>{extra.title}</b>
                    {extra.text}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Portals */}
          <section className={styles.band}>
            <div className={styles.wrap}>
              <h2>Dedicated portals for the vessel and the seafarer</h2>
              <p className={styles.lead}>Each account opens only the information that belongs to that vessel or crew member.</p>
              <div className={styles.ports}>
                <article className={styles.port}>
                  <div>
                    <h3>Vessel Portal</h3>
                    <p>Masters see required ranks and manning, sign crew on and off, and maintain cash advances and the monthly cash book.</p>
                  </div>
                  <div className={`${styles.device} ${styles.laptop}`} aria-hidden="true">
                    <header>
                      AquaCrew <span>Vessel Portal</span>
                    </header>
                    <div className={styles.in}>
                      <div className={`${styles.row} ${styles.cols4}`}>
                        {vesselCounts.map(({ count, label, tone }) => (
                          <div key={label} className={`${styles.card} ${tone}`} style={{ padding: "10px 12px" }}>
                            <b style={{ fontSize: 20, display: "block" }}>{count}</b>
                            {label}
                          </div>
                        ))}
                      </div>
                      <div className={styles.card}>
                        <h4>Assigned crew</h4>
                        <div className={styles.scroll}>
                          <table>
                            <tbody>
                              {assignedCrew.map(({ rank, status, tone, date }) => (
                                <tr key={rank}>
                                  <td>{rank}</td>
                                  <td>
                                    <span className={`${styles.pill} ${tone}`}>{status}</span>
                                  </td>
                                  <td>{date}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
                <article className={styles.port}>
                  <div>
                    <h3>Crew Portal</h3>
                    <p>Seafarers update their profile and availability, follow crew changes and travel, apply for vacancies and download payslips.</p>
                  </div>
                  <div className={`${styles.device} ${styles.phone}`} aria-hidden="true">
                    <header>
                      AquaCrew <span>Crew Portal</span>
                    </header>
                    <div className={styles.in}>
                      {crewPortalCards.map(({ label, value, status, tone }) => (
                        <div key={label} className={styles.card}>
                          <small>{label}</small>
                          <div>
                            <b>{value}</b>
                            <span className={`${styles.pill} ${tone}`}>{status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Configuration */}
          <section className={`${styles.band} ${styles.grey}`}>
            <div className={styles.wrap}>
              <h2>Configured to your fleet, ranks and pay rules</h2>
              <p className={styles.lead}>Set a standard by vessel type, then override it for an individual vessel where needed.</p>
              <div className={styles.config}>
                {configuration.map((group) => (
                  <div key={group.title}>
                    <h3>{group.title}</h3>
                    <ul>
                      {group.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Roles */}
          <section className={styles.band}>
            <div className={styles.wrap}>
              <h2>Designed for every role in crew management</h2>
              <dl className={styles.roles}>
                {roles.map(({ name, text }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Call to action ("contactus" is where the navbar and footer buttons land) */}
          <section id="contactus" className={`${styles.anchor} ${styles.ctaSpace}`}>
            <div className={`${styles.wrap} ${styles.cta}`}>
              <div>
                <h2>See AquaCrew with your own fleet</h2>
                <p className={styles.lead}>A guided demonstration, based on your vessels and ranks.</p>
              </div>
              <div className={styles.acts}>
                <Link className={styles.btn} href={`${ROUTES.home}#contactus`}>
                  Book a demo
                </Link>
                <span>
                  or{" "}
                  <a className={styles.emailLink} href={gmailUrl} target="_blank" rel="noopener noreferrer">
                    {CONTACT_DETAILS.email}
                  </a>
                </span>
              </div>
            </div>
          </section>
        </main>
      </MotionProvider>

      <Footer />
    </>
  );
}
