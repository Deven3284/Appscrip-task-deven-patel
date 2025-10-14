"use client";
import styles from "./SidebarFilters.module.css";
import { useState } from "react";

const FILTERS = [
  "IDEAL FOR", "OCCASION", "WORK", "FABRIC", "SEGMENT",
  "SUITABLE FOR", "RAW MATERIALS", "PATTERN"
];

export default function SidebarFilters() {
  const [open, setOpen] = useState({});

  return (
    <aside className={styles.sidebar}>
      <div className={styles.checkboxRow}>
        <input type="checkbox" id="customizable" />
        <label htmlFor="customizable" className={styles.checkboxLabel}>
          CUSTOMIZBLE
        </label>
      </div>
      {FILTERS.map(label => (
        <div key={label} className={styles.filterSection}>
          <div
            className={styles.filterHeader}
            onClick={() => setOpen(o => ({ ...o, [label]: !o[label] }))}
          >
            <span>{label}</span>
            <span className={styles.arrow}>{open[label] ? "▲" : "▼"}</span>
          </div>
          <div className={styles.filterValue}>All</div>
        </div>
      ))}
    </aside>
  );
}
