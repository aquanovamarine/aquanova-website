"use client";

import { useState } from "react";
import { delay } from "../delay";
import styles from "./aquacrew.module.css";

const mandatory = { label: "Mandatory", tone: styles.red };
const conditional = { label: "Conditional", tone: styles.yellow };
const notApplicable = { label: "Not applicable", tone: styles.neutral };
const M = mandatory;
const C = conditional;
const N = notApplicable;

const certificates = [
  "Basic Safety Training",
  "Advanced Fire Fighting",
  "Medical First Aid",
  "GMDSS Radio Operator",
  "Gas Tanker Advanced Training",
  "High Voltage Training",
];

// One rule per certificate, in the order above.
const ranks = [
  { name: "Master", rules: [M, M, M, M, M, N] },
  { name: "Second Officer", rules: [M, M, M, M, C, N] },
  { name: "Chief Engineer", rules: [M, M, M, N, M, M] },
  { name: "Bosun", rules: [M, C, N, N, C, N] },
];

/** Sample certificate rules: pick a rank to see what it needs. */
export default function CertificateRules() {
  const [rank, setRank] = useState(ranks[0]);

  return (
    <div className={styles.matrix}>
      <div className={styles.pick} role="group" aria-label="Choose a rank">
        {ranks.map((r) => (
          <button key={r.name} type="button" aria-pressed={r === rank} onClick={() => setRank(r)}>
            {r.name}
          </button>
        ))}
      </div>
      <ul aria-live="polite">
        {certificates.map((certificate, i) => (
          // The rank in the key replays the animation when the rank changes.
          <li key={`${rank.name} ${certificate}`}>
            <span>{certificate}</span>
            <span className={`${styles.pill} ${rank.rules[i].tone}`} style={delay(i * 0.06)}>
              {rank.rules[i].label}
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.note} style={{ marginTop: 12 }}>
        Gas tanker, sample rules
      </p>
    </div>
  );
}
