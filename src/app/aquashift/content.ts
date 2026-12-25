// Copy for the AquaShift page. Edit text here; the components only lay it out.

export const hero = {
  label: "AquaShift: Work & Rest Hour Management",
  title: { before: "Clarity for every", accent: "crew hour." },
  text: "AquaShift helps maritime teams plan duties, record work and rest hours, and review compliance indicators across their vessels.",
  facts: ["MLC 2006", "STCW", "Vessel & crew records"],
};

// Shown by search engines and link previews, not on the page.
export const seoDescription =
  "Plan duties, record work and rest hours, and review MLC and STCW compliance indicators across your vessels with AquaShift.";

export type Screen = {
  /** File name in public/aquashift: <id>-960.webp, <id>-1440.webp and the closer <id>-phone.webp. */
  id: "dashboard" | "timesheet" | "regime" | "planner" | "reports";
  title: string;
  alt: string;
};

const screens = {
  dashboard: {
    id: "dashboard",
    title: "Dashboard",
    alt: "AquaShift dashboard with active crew, compliance rate and a compliance trend chart",
  },
  timesheet: {
    id: "timesheet",
    title: "Timesheet",
    alt: "AquaShift timesheet with work periods marked on a 24-hour grid for each day",
  },
  regime: {
    id: "regime",
    title: "Regime",
    alt: "AquaShift regime screen listing the ILO MLC rest and work hour rules",
  },
  planner: {
    id: "planner",
    title: "Planner",
    alt: "AquaShift voyage planner showing an active voyage with its ports, dates and regime",
  },
  reports: {
    id: "reports",
    title: "Reports",
    alt: "AquaShift individual monthly overtime and rest record with an Export button",
  },
} satisfies Record<Screen["id"], Screen>;

export const heroScreens: Screen[] = [screens.dashboard, screens.timesheet, screens.regime];

export const capabilitiesSection = {
  label: "Core capabilities",
  title: "One workspace for crew hours",
  text: "From vessel setup to reporting, AquaShift brings the key steps of work and rest management into a focused workflow.",
};

export const capabilities = [
  { id: "crew", title: "Vessels & crew", text: "Maintain vessel details, crew assignments and sign-off records." },
  { id: "timesheets", title: "Work & rest timesheets", text: "Capture work, watchkeeping and drill periods in a daily timeline." },
  { id: "planning", title: "Duty planning", text: "Set schedules and templates for planned onboard duties." },
  { id: "regime", title: "Regime review", text: "Review the MLC and STCW rule settings shown in the application." },
  { id: "visibility", title: "Compliance visibility", text: "Monitor dashboard trends and non-compliance events for review." },
  { id: "reports", title: "Reports & exports", text: "Generate rest-hour records, working arrangements and overtime reports." },
] as const;

export const tourSection = {
  label: "Interactive product tour",
  title: "Explore the workflow",
  text: "Select a view to see how the main tasks fit together.",
};

export const tour: { screen: Screen; text: string; caption: string }[] = [
  {
    screen: screens.timesheet,
    text: "Record daily work and rest periods.",
    caption: "Mark work, watchkeeping and drill periods on each day’s 24-hour grid.",
  },
  {
    screen: screens.planner,
    text: "Review voyage planning and schedules.",
    caption: "Keep each voyage’s ports, dates and active regime together.",
  },
  {
    screen: screens.reports,
    text: "Review records and reporting options.",
    caption: "Open crew, overtime and non-compliance reports by month, ready to export.",
  },
];

export const regulations = {
  label: "Regulatory context",
  title: "Support informed rest-hour reviews",
  text: "MLC and STCW set work and rest requirements. The usual minimum-rest baseline is shown here. Rest splitting, intervals, exceptions and flag-state rules also matter.",
  limits: [
    { value: "10 h", label: "Minimum rest in any 24-hour period" },
    { value: "77 h", label: "Minimum rest in any 7-day period" },
  ],
  sources: [
    {
      label: "ILO MLC guidance",
      href: "https://www.ilo.org/dyn/normlex/en/f?p=NORMLEXPUB%3A91%3A0%3A%3ANO%3A%3AP91_SECTION%3AMLC_A2",
    },
    {
      label: "IMO guidance",
      href: "https://www.imo.org/en/ourwork/humanelement/pages/seafarers-hours-of-work-and-rest.aspx",
    },
  ],
};

export const salesCta = {
  title: "See AquaShift in action",
  text: "Discuss your vessel and crew management needs with Aquanova.",
};
