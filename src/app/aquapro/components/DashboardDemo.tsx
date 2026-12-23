"use client";

import { useEffect, useState, type ReactNode } from "react";
import { dashboard, dashboardCallouts } from "../content";
import AppFrame from "./AppFrame";
import motion from "./aquapro.module.css";
import { useMotion } from "./MotionProvider";
import { demoCard, demoTitle, sampleNote, tones } from "./styles";
import TiltOnScroll from "./TiltOnScroll";

const stepMs = 3200;
const { quickActions, pendingWorkOrders, pendingRequisitions, approvedWorkOrders } = dashboard;

type Stat = { label: string; value: number; tone: keyof typeof tones; changed?: boolean };

const dryDock: Stat[] = [
  { label: "Draft", value: 3, tone: "blue" },
  { label: "Submitted", value: 9, tone: "teal" },
  { label: "Clarification Required", value: 1, tone: "orange" },
  { label: "Resubmitted", value: 1, tone: "purple" },
  { label: "Accepted", value: 14, tone: "green" },
  { label: "Rejected", value: 1, tone: "red" },
];

const requisitions: Stat[] = [
  { label: "Draft", value: 4, tone: "yellow" },
  { label: "Open", value: 11, tone: "blue" },
  { label: "Sent for Quote", value: 8, tone: "teal" },
  { label: "Quoted", value: 6, tone: "purple" },
  { label: "Pending Approval", value: pendingRequisitions, tone: "orange" },
];

/** Grows for a moment when the number changes; the new `key` restarts the animation. */
function Count({ value, changed }: { value: number; changed?: boolean }) {
  return (
    <span key={value} className={changed ? motion.bump : undefined}>
      {value}
    </span>
  );
}

function Card({ title, callout, active, children }: { title: string; callout?: number; active?: boolean; children: ReactNode }) {
  return (
    <div
      className={`${demoCard} transition-[box-shadow,border-color] duration-300 ${
        active ? "border-[#136281] shadow-[0_0_0_3px_rgba(19,98,129,0.2)]" : ""
      }`}
    >
      <p className={`${demoTitle} mb-2.5 flex items-center gap-2.5 text-[15px]`}>
        {title}
        {callout && (
          <span
            aria-hidden="true"
            className={`grid size-[26px] flex-none place-items-center rounded-full bg-[#136281] text-[13px] font-bold text-white transition-shadow duration-300 ${
              active ? "shadow-[0_0_0_6px_rgba(19,98,129,0.2)]" : ""
            }`}
          >
            {callout}
          </span>
        )}
      </p>
      {children}
    </div>
  );
}

function Stats({ items, columns }: { items: Stat[]; columns: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-2.5 sm:grid-cols-3 ${columns}`}>
      {items.map((s) => (
        <li key={s.label} className={`rounded-[9px] px-3 py-2.5 text-[12.5px] font-medium ${tones[s.tone]}`}>
          <span className="block text-[21px] font-bold tabular-nums">
            <Count value={s.value} changed={s.changed} />
          </span>
          {s.label}
        </li>
      ))}
    </ul>
  );
}

/** Dashboard whose three callouts light up in turn; on the second, one work order is approved. */
export default function DashboardDemo() {
  const { paused, reduced } = useMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => setTick((t) => t + 1), stepMs);
    return () => clearInterval(timer);
  }, [paused, reduced]);

  // Reduced motion shows the finished state: one approval made, no callout singled out.
  const active = reduced ? -1 : tick % 3;
  // One approval each time callout 2 comes round; starts again before the pending count reaches 0.
  const approvals = reduced ? 1 : Math.floor((tick + 2) / 3) % pendingWorkOrders;
  const changed = tick > 0;
  const pending = pendingWorkOrders - approvals;

  const workOrders: Stat[] = [
    { label: "In Window", value: 48, tone: "blue" },
    { label: "Due", value: 12, tone: "yellow" },
    { label: "Overdue", value: 3, tone: "red" },
    { label: "Pending Approval", value: pending, tone: "purple", changed },
    { label: "Extension Requested", value: 2, tone: "orange" },
    { label: "Approved", value: approvedWorkOrders + approvals, tone: "green", changed },
  ];
  // The alert counts work orders and requisitions together, so it falls with each approval.
  const alerts: Stat[] = [
    { label: "Certificates expiring", value: 4, tone: "red" },
    { label: "Open reports", value: 9, tone: "blue" },
    { label: "Pending approvals", value: pending + pendingRequisitions, tone: "yellow", changed },
  ];

  return (
    <figure className="m-0">
      <TiltOnScroll>
        <AppFrame title="Fleet dashboard" vessel="All vessels">
          <div className="grid gap-4 p-4 lg:grid-cols-[220px_minmax(0,1fr)]">
            <div className="order-2 flex flex-col gap-3 lg:order-none">
              <Card title="Quick Actions" callout={1} active={active === 0}>
                <ul className="flex flex-col gap-[7px] text-[13px] font-medium">
                  {quickActions.map((action) => (
                    <li key={action} className="rounded-[7px] border border-[#D3E1E8] bg-[#F7FAFC] px-2.5 py-2">
                      {action}
                    </li>
                  ))}
                </ul>
              </Card>
              <Card title="Alerts" callout={3} active={active === 2}>
                <ul className="flex flex-col gap-[7px] text-[13px] font-medium">
                  {alerts.map((a) => (
                    <li key={a.label} className={`flex justify-between gap-2 rounded-md border-l-4 px-2.5 py-2 ${tones[a.tone]}`}>
                      {a.label}
                      <span className="font-bold">
                        <Count value={a.value} changed={a.changed} />
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
            <div className="flex min-w-0 flex-col gap-3">
              <Card title="Work Orders" callout={2} active={active === 1}>
                <Stats items={workOrders} columns="xl:grid-cols-6" />
              </Card>
              <Card title="Dry-Dock Management">
                <Stats items={dryDock} columns="xl:grid-cols-6" />
              </Card>
              <Card title="Procurement: Requisitions">
                <Stats items={requisitions} columns="xl:grid-cols-5" />
              </Card>
            </div>
          </div>
        </AppFrame>
      </TiltOnScroll>
      <figcaption>
        <ol className="m-0 mt-7 grid list-none gap-7 p-0 md:grid-cols-3">
          {dashboardCallouts.map((c, i) => (
            <li
              key={c.title}
              className={`border-t-[3px] pt-3 text-[#4A6372] transition-colors duration-300 ${
                active === i ? "border-[#136281]" : "border-[#D3E1E8]"
              }`}
            >
              <strong className="font-semibold text-[#0B2F40]">
                {i + 1}. {c.title}
              </strong>{" "}
              {c.text}
            </li>
          ))}
        </ol>
        <p className={`${sampleNote} mt-3.5`}>Sample data</p>
      </figcaption>
    </figure>
  );
}
