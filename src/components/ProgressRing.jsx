import React from 'react'
import styles from './ProgressRing.module.css'

export default function ProgressRing({ pct, label }) {
  const r = 72
  const circ = 2 * Math.PI * r
  const offset = circ - (circ * Math.min(100, pct)) / 100

  return (
    <div className={styles.wrap}>
      <svg
        width="180" height="180" viewBox="0 0 180 180"
        role="img"
        aria-label={`Life progress ring showing ${pct.toFixed(1)}% of life lived`}
      >
        <circle cx="90" cy="90" r={r} fill="none" stroke="var(--purple-100)" strokeWidth="14" />
        <circle
          cx="90" cy="90" r={r} fill="none"
          stroke="var(--purple-600)" strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${circ.toFixed(2)}`}
          strokeDashoffset={offset.toFixed(2)}
          transform="rotate(-90 90 90)"
          className={styles.arc}
        />
      </svg>
      <div className={styles.center}>
        <span className={styles.pct}>{pct.toFixed(1)}%</span>
        <span className={styles.sub}>of life lived</span>
      </div>
      {label && <p className={styles.label}>{label}</p>}
    </div>
  )
}
