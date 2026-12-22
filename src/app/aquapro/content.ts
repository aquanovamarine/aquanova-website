// Copy and sample data for the AquaPro pages. Edit text here; the components only lay it out.
// Every figure in the product demos is sample data, not a customer's.

// The title is split so the middle part can be set in the accent colour.
export const hero = {
  label: "AquaPro: Integrated Ship Management",
  title: { before: "Every technical process. ", accent: "One platform.", after: " On board and ashore." },
  text: "Voyage performance, planned maintenance, procurement and QHSE on one integrated platform, designed for use at sea on desktop, tablet or phone.",
};

// Shown by search engines and link previews, not on the page.
export const seoDescription =
  "Voyage reporting, planned maintenance, procurement and QHSE in one connected system, built to work at sea on desktop, tablet or phone.";

export const heroFacts = [
  { label: "At sea", value: "Offline-ready operation" },
  { label: "Data", value: "Ship-to-shore synchronisation" },
  { label: "Security", value: "Role-based access control" },
  { label: "Accountability", value: "Full audit trail" },
];

// Captions under the dashboard demo; each matches a numbered card on it.
export const dashboardCallouts = [
  {
    title: "Rapid reporting.",
    text: "Raise a non-conformity, observation, near miss or incident directly from the dashboard.",
  },
  { title: "Status at a glance.", text: "Work orders, dry-dock jobs and requisitions, grouped by status." },
  {
    title: "Priority alerts.",
    text: "Expiring certificates, open reports and pending approvals, brought to the top.",
  },
];

export const workflow = {
  title: "A connected ship-to-shore workflow",
  text: "Work recorded on board becomes visible to the office without re-entry.",
  sceneAlt: "Records leave a working ship by satellite and arrive on the office dashboard",
  // The first two steps happen on board, the last two ashore.
  steps: [
    {
      title: "Capture on board",
      text: "Crew record voyage reports, running hours and maintenance jobs, with or without a connection.",
      status: { after: "Noon report: saved on board" },
    },
    {
      title: "Synchronise securely",
      text: "Records and files transfer to the office as soon as a connection is available.",
      status: { before: "Reports and files: queued", after: "Reports and files: delivered" },
    },
    {
      title: "Manage ashore",
      text: "Superintendents see what is due, expiring or awaiting approval, and act in the same system.",
      tags: ["Due", "Expiring", "Awaiting approval"],
    },
    {
      title: "Demonstrate compliance",
      text: "Emissions, inspection and audit records are ready for review on request.",
      tags: ["Emissions", "Inspections", "Audits"],
    },
  ] as { title: string; text: string; status?: { before?: string; after: string }; tags?: string[] }[],
};

export const featuresSection = {
  title: "Integrated capabilities for technical management",
  text: "Each capability shares the same vessel, component and user data.",
};

// `id` picks the card's icon and the table it links to on the full feature list.
export const features = [
  {
    id: "voyage",
    title: "Voyage Performance Management",
    line: "A complete operational record for every voyage.",
    points: ["Voyage plans and itineraries", "Noon, position and event reports", "Bunker and consumption records"],
  },
  {
    id: "emissions",
    title: "Emissions Monitoring & Reporting",
    line: "Carbon intensity tracked from approved reports.",
    points: ["CII monitoring and exclusions", "EU emissions data", "ABS-format voyage export"],
  },
  {
    id: "maintenance",
    title: "Planned Maintenance System",
    line: "Job scheduling and history for every component.",
    points: ["Running-hour and calendar scheduling", "Dry-dock specifications", "Work order history"],
  },
  {
    id: "spares",
    title: "Spares & Inventory Control",
    line: "Stock visibility linked to machinery.",
    points: ["Engine and vessel parts catalogues", "Component-linked spares", "On-board stock levels"],
  },
  {
    id: "procurement",
    title: "Procurement & Invoice Management",
    line: "A controlled process from requisition to invoice.",
    points: ["RFQs and quotation analysis", "Purchase orders and invoices", "Vendor portal"],
  },
  {
    id: "qhse",
    title: "QHSE & Inspection Management",
    line: "Findings tracked from report to close-out.",
    points: ["Inspections and audits", "Incident and near-miss reporting", "Corrective and preventive actions"],
  },
  {
    id: "certificates",
    title: "Certificate & Document Control",
    line: "Certificate validity, monitored through to expiry.",
    points: ["Expiry alerts", "Secure document storage", "On-board access"],
  },
  {
    id: "fleet",
    title: "Fleet Configuration",
    line: "One standard set-up, applied fleet-wide.",
    points: ["Vessel particulars", "Tank configuration", "Owner, agent and master data"],
  },
] as const;

export type FeatureId = (typeof features)[number]["id"];

// Emissions section. The switch turns one sample exclusion on; the panel shows its effect.
export const cii = {
  label: "Emissions monitoring: CII",
  title: "Carbon intensity, calculated from approved voyage data",
  text: "Record permitted exclusions, support them with evidence and review their impact before the report is approved.",
  exclusion: {
    title: "Fired boiler: cargo heating and discharge pump",
    detail: "VLSFO, boiler: 0.600 MT × Cf 3.151 = 1.891\u00a0t\u00a0CO₂",
    fuel: 0.6,
    co2: 1.89,
  },
  // Reported consumption in MT; `excluded` marks the rows the exclusion counts towards.
  consumption: [
    { label: "VLSFO, total", reported: 4.6, excluded: true },
    { label: "Boilers, VLSFO", reported: 2, excluded: true },
    { label: "Auxiliary engines, VLSFO", reported: 2.6, excluded: false },
  ],
  points: [
    { title: "Exclusion control", text: "Apply an exclusion, or keep it for the record only." },
    { title: "Itemised evidence", text: "Equipment, fuel, tonnes and CO₂, with remarks and attachments." },
    { title: "Report-level impact", text: "Results by fuel and by equipment, against reported consumption." },
    { title: "Pre-approval validation", text: "Confirms that exclusions stay within reported consumption." },
  ],
};

// Dashboard demo.
export const dashboard = {
  quickActions: ["Non-conformity", "Observation report", "Near-miss report", "Incident report"],
  // Counts the animation changes: one work order at a time moves from pending to approved.
  pendingWorkOrders: 5,
  pendingRequisitions: 2,
  approvedWorkOrders: 126,
};

// "The platform in operation" tabs, in order.
export const demosTitle = "The platform in operation";

export const demoTabs = [
  { id: "position", title: "Position report", caption: "Noon and event reports submitted directly from the bridge." },
  {
    id: "work-order",
    title: "Planned work order",
    caption: "Every maintenance job tracked from due date to sign-off.",
  },
  {
    id: "quotes",
    title: "Quotation analysis",
    caption: "Vendor quotations compared line by line, with the lowest price highlighted.",
  },
] as const;

export type DemoId = (typeof demoTabs)[number]["id"];

export const positionReport: [label: string, value: string][] = [
  ["Event", "Noon at sea"],
  ["Report date and time", "26/11/2026, 12:00"],
  ["Time zone", "GMT -03:00"],
  ["Vessel location", "At sea"],
  ["From port", "Santos"],
  ["To port", "Campana"],
  ["Latitude", "28°40' S"],
  ["Longitude", "47°10' W"],
  ["Average speed", "12.4 kn"],
  ["Distance", "298 nm"],
  ["Main engine fuel", "18.2 MT"],
  ["Weather", "Force 4, south-east"],
];

export const workOrder = {
  fields: [
    ["Job type", "Planned, running hours"],
    ["Interval", "2,000 h or 12 months"],
    ["Running hours", "20,396 h"],
    ["Assigned to", "Second Engineer"],
  ] as [label: string, value: string][],
  checklist: [
    "Isolate fuel supply and drain line",
    "Remove pump, inspect plunger and barrel",
    "Renew O-rings and seals",
    "Pressure-test and record readings",
    "Refit, bleed and run-test",
  ],
};

export const quotes = {
  vendors: ["Vendor A", "Vendor B", "Vendor C"],
  // Prices in USD, one per vendor.
  items: [
    { name: "Fuel injection pump O-ring kit", prices: [640, 596, 702] },
    { name: "Plunger and barrel assembly", prices: [3450, 3610, 3525] },
    { name: "Delivery valve", prices: [820, 790, 760] },
    { name: "Fuel filter element", prices: [312, 288, 330] },
  ],
  terms: [
    { name: "Delivery", values: ["7 days", "5 days", "10 days"] },
    { name: "Payment terms", values: ["30 days", "45 days", "30 days"] },
  ],
};

export const complianceSection = {
  title: "Inspection-ready records, maintained as you operate",
  groups: [
    { label: "Emissions", standards: "CII, EU emissions, ABS format" },
    { label: "Codes and management systems", standards: "ISM, ISPS, MLC, ISO" },
    { label: "Inspection and vetting", standards: "PSC, SIRE, RightShip" },
  ],
};

export const rolesSection = { title: "Designed for every role in ship operations" };

export const roles = [
  { name: "Masters", line: "Submit voyage, position and bunker reports from the bridge." },
  { name: "Chief Engineers", line: "Maintain running hours and close out work orders on board." },
  { name: "Technical Superintendents", line: "Oversee maintenance and dry-dock planning across the fleet." },
  { name: "Procurement Teams", line: "Manage RFQs and compare quotations line by line." },
  { name: "QHSE Managers", line: "Track inspections, audits and corrective actions to closure." },
  { name: "Vendors", line: "Submit quotations and invoices through a dedicated portal." },
];

export const demoCta = {
  title: "See AquaPro on your own fleet",
  text: "A 30-minute demonstration, tailored to your vessels and processes.",
};

// Closing box on the full feature list page.
export const cta = {
  title: "See AquaPro on your own fleet.",
  text: "A 30-minute walkthrough, tailored to your vessels.",
};

// Full feature list: one table per feature area, one line per capability.
export const featureGroups: { id: string; title: string; rows: [string, string][] }[] = [
  {
    id: "voyage",
    title: "Voyage & Performance",
    rows: [
      ["Voyage planning", "Create voyages with ports, dates and voyage numbers."],
      ["Itinerary", "Plan port calls with arrival and departure times in local time zones."],
      ["Charter details", "Record charterer and charter-party information per voyage."],
      ["Time zones", "Every report and port call kept in local time and UTC."],
      ["Voyage documents", "Attach voyage files and keep them with the voyage."],
      ["Noon & position reports", "Daily reports with position, speed, distance and weather."],
      ["Event reports", "Arrival, departure, anchoring and other events, time-stamped."],
      ["Engine data", "Main and auxiliary engine readings in each report."],
      ["Fuel & lube oil", "Consumption and remaining stock by fuel and oil grade."],
      ["Fresh water", "Production, consumption and stock on board."],
      ["Cargo & stability", "Cargo loaded, discharged and carried, with stability data."],
      ["Bunker reports", "Record bunkering with delivery note (BDN) details."],
      ["Tank transfers", "Log fuel moved between tanks."],
      ["Consumption log", "One running log of fuel used across all reports."],
    ],
  },
  {
    id: "emissions",
    title: "Emissions Reporting",
    rows: [
      ["CII tracking", "Carbon Intensity Indicator calculated from approved voyage reports."],
      ["CII exclusions", "Mark approved exclusion periods, with supporting attachments."],
      ["EU consumption data", "Fuel and voyage data prepared for EU emissions reporting."],
      ["ABS-format voyage data", "Voyage rows built automatically in ABS’s import template."],
      ["Always up to date", "Emissions data rebuilds itself when a report changes."],
    ],
  },
  {
    id: "maintenance",
    title: "Planned Maintenance",
    rows: [
      ["Component hierarchy", "Every machine and system on board, organised by SFI code."],
      ["Running hours", "Record hours per component; jobs fall due automatically."],
      ["Planned work orders", "Jobs by calendar interval, running hours, or both."],
      ["Unplanned work orders", "Raise one-off jobs for breakdowns and repairs."],
      ["Work order history", "Full record of every job done on each component."],
      ["Work plans", "Reusable job templates with job descriptions and checklist tasks."],
      ["Work planner", "See all upcoming jobs across the vessel on one planner."],
      ["Daily work planner", "Plan and assign each day’s jobs on board."],
      ["Checklists", "Standard checklists attached to jobs and inspections."],
      ["Defect reporting", "Report defects, track them and close them out."],
      ["Dry-dock requests", "Step-by-step job specs: defect, equipment, class recommendation, proposed repair."],
      ["Dry-dock attachments", "Photos, drawings and survey files kept with each dry-dock job."],
      ["Dry-dock reports", "Download the full dry-dock specification as PDF or Excel."],
      ["Dry-dock sync", "Prepare dry-dock jobs on board offline; they sync to shore automatically."],
      ["PDF job cards", "Download work orders and defects as printable reports."],
    ],
  },
  {
    id: "spares",
    title: "Spares & Inventory",
    rows: [
      ["Engine parts catalogue", "Spare parts listed against each engine and maker."],
      ["Vessel parts catalogue", "All other spares and stores for the vessel."],
      ["Spares linked to machinery", "Find the right part straight from the component."],
      ["Store categories", "Group stores and consumables your way."],
      ["Inventory levels", "Current stock on board for every spare and store item."],
      ["Bulk upload", "Import spares lists from Excel to get started fast."],
    ],
  },
  {
    id: "procurement",
    title: "Procurement & Finance",
    rows: [
      ["Requisitions", "Vessels request spares, stores and services from shore."],
      ["RFQs", "Send requests for quotation to several vendors at once."],
      ["Excel RFQ import & export", "Exchange RFQs with vendors as spreadsheets."],
      ["Quote comparison", "Compare vendor prices side by side and export to PDF."],
      ["Purchase orders", "Turn the chosen quote into a purchase order."],
      ["Invoices", "Match vendor invoices to purchase orders."],
      ["Cost allocation", "Split invoices across ledgers, group codes and bill-to codes."],
      ["Vendor management", "Keep vendor details, payment terms and shipment methods."],
      ["Vendor portal", "Vendors view RFQs, submit quotes and invoices online."],
      ["Approvals", "Requests move through review and approval before purchase."],
    ],
  },
  {
    id: "qhse",
    title: "QHSE & Inspections",
    rows: [
      ["Vetting inspections", "SIRE, CDI, RightShip, charterer and owner inspections."],
      ["Port & flag inspections", "PSC, USCG, flag state, port health and terminal inspections."],
      ["Internal inspections", "Vessel and self-inspections by your own team."],
      ["External audits", "ISM, ISPS, ISO and MLC audits by class or flag."],
      ["Internal audits", "Combined ISM/MLC/ISO, ISPS and procurement audits."],
      ["Navigation audits", "Static and underway (dynamic) navigation audits."],
      ["Environmental audits", "Audit environmental compliance on board."],
      ["Incident reports", "Record incidents with full details and attachments."],
      ["Near-miss reports", "Capture near misses before they become incidents."],
      ["Observations", "Log safety observations from crew and visitors."],
      ["Non-conformities", "Raise non-conformities from any inspection or audit."],
      ["Root-cause analysis", "Built-in cause analysis on every finding."],
      ["Corrective actions", "Assign fixes, link them to work orders, requisitions or POs, and track to close."],
      ["Preventive actions", "Stop findings from happening again."],
      ["Hull & machinery reports", "Hull and machinery reports in one standard format."],
      ["LARP (SAFE) reports", "Record LARP (SAFE) safety reports by category."],
      ["Best practices", "Share good practice across the fleet."],
      ["Improvement suggestions", "Crew propose improvements; shore reviews them."],
      ["PDF downloads", "Export any report for inspectors and clients."],
    ],
  },
  {
    id: "certificates",
    title: "Certificates & Documents",
    rows: [
      ["Vessel certificates", "Every statutory and class certificate in one register."],
      ["Expiry tracking", "See what expires next and get alerts in time."],
      ["Certificate setup", "Configure certificate types to match your fleet."],
      ["Attachments", "Store scanned certificates and files with each record."],
      ["Secure storage", "Documents kept in secure cloud storage."],
      ["On board too", "Certificate files sync to the vessel for offline access."],
    ],
  },
  {
    id: "fleet",
    title: "Fleet Setup",
    rows: [
      ["Vessel particulars", "Main details and specifications for every ship."],
      ["Tank configuration", "Set up each vessel’s tanks and capacities."],
      ["Custom tank contents", "Add your own content types and form fields, no code needed."],
      ["Owners", "Keep owner details and link them to vessels."],
      ["Agents", "Maintain port agents, listed by port."],
      ["Ports & time zones", "Built-in port list with local time zones."],
      ["Master data", "Shared lists used across every feature."],
      ["Data import", "Load existing data from Excel during onboarding."],
    ],
  },
  {
    id: "platform",
    title: "Platform, security & administration",
    rows: [
      ["Ship-to-shore sync", "Vessel and office data stay in step automatically."],
      ["Works offline", "Crew keep working at sea; data syncs when connected."],
      ["Signed file transfer", "Files move between ship and shore over verified, signed connections."],
      ["User management", "Add users, set profiles and assign them to vessels."],
      ["Roles & permissions", "Control exactly what each role can see and do."],
      ["Vessel-level access", "Users see only the vessels assigned to them."],
      ["Audit trail", "Every change logged with who, what and when."],
      ["Notifications", "In-app and email alerts for approvals, due jobs and expiring certificates."],
      ["Exports", "PDF and Excel exports across all features."],
      ["Saved table views", "Each user keeps their own column and filter layout."],
      [
        "Fleet dashboard",
        "Expiring certificates, due surveys, open and overdue reports and pending approvals on one screen.",
      ],
      ["Any device", "Every feature works on desktop, tablet and phone."],
      ["Web-based", "Runs in the browser; nothing to install in the office."],
    ],
  },
];
