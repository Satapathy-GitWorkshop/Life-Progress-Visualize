import React from 'react'
import ProgressRing from './ProgressRing'
import StatCard from './StatCard'
import BarRow from './BarRow'
import { fmt, diffDays, NUDGES, QUOTES } from '../utils/lifeCalc'
import styles from './OverviewTab.module.css'

function BirthdayBanner({ name, years, onClose }) {
  return (
    <div className={styles.bdayBanner} role="alert">
      <div className={styles.confetti} aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className={styles.piece} style={{
            left: `${Math.random() * 100}%`,
            background: ['#534AB7','#1D9E75','#D4537E','#BA7517','#378ADD'][i % 5],
            animationDelay: `${Math.random() * 0.6}s`,
            animationDuration: `${0.8 + Math.random() * 0.8}s`,
          }} />
        ))}
      </div>
      <p className={styles.bdayTitle}>happy birthday, {name}!</p>
      <p className={styles.bdaySub}>you are {years} today 🎉</p>
    </div>
  )
}

export default function OverviewTab({ data }) {
  const [copied, setCopied] = React.useState(false)
  const { pct, daysAlive, weeksAlive, totalWeeks, years, months, hours,
    nextBday, daysToB, isBday, yearPct, dayPct, weekPct,
    milestone1000w, milestone10000d, retirement, nextDec, nextDecDate, name, now } = data

  const qi = Math.min(3, Math.floor(pct / 26))
  const satLeft = totalWeeks - weeksAlive

  function copyStats() {
    const bars = Math.round(pct / 5)
    const text = `Life Progress — ${name}\n${'█'.repeat(bars)}${'░'.repeat(20 - bars)} ${pct.toFixed(1)}%\n\nDays lived: ${fmt(Math.floor(daysAlive))}\nWeeks: ${fmt(weeksAlive)}/${fmt(totalWeeks)}\nHeartbeats: ~${fmt(Math.round(daysAlive * 100000))}\nSaturdays left: ~${fmt(satLeft)}\n#lifevisualizer`
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  function mrow(label, date) {
    const past = date <= now
    const diff = diffDays(date, now)
    return (
      <div className={styles.msRow} key={label}>
        <span className={styles.msLabel}>{label}</span>
        <span className={styles.msRight}>
          {past && <span className={styles.msDone}>done</span>}
          <span className={styles.msVal}>{past ? `${fmt(diff)} days ago` : `${fmt(diff)} days away`}</span>
        </span>
      </div>
    )
  }

  const quirky = [
    { v: fmt(Math.floor(daysAlive / 7)), l: 'mondays survived' },
    { v: fmt(Math.round(daysAlive * 100000)), l: 'heartbeats' },
    { v: fmt(Math.round(daysAlive * 20000)), l: 'breaths taken' },
    { v: fmt(Math.floor(daysAlive)), l: 'sunrises witnessed' },
    { v: fmt(Math.floor(daysAlive / 91.25)), l: 'seasons lived' },
    { v: (daysAlive / 365.25).toFixed(1) + '×', l: 'earth orbits' },
    { v: fmt(Math.floor(daysAlive / 29.5)), l: 'moon phases' },
    { v: fmt(satLeft), l: 'saturdays left' },
  ]

  return (
    <div className={styles.wrap}>
      {isBday && <BirthdayBanner name={name} years={years} />}

      <div className={styles.card}>
        <ProgressRing
          pct={pct}
          label={isBday ? undefined : `${daysToB} days to next birthday`}
        />
        <div className={styles.sectionLabel}>time bars</div>
        <BarRow label="today" value={dayPct} />
        <BarRow label="this week" value={weekPct} />
        <BarRow label="this year" value={yearPct} />
        <BarRow label="your life" value={pct} />
      </div>

      <div className={styles.sectionLabel}>core stats</div>
      <div className={styles.statGrid}>
        <StatCard value={String(years)} label="years old" />
        <StatCard value={fmt(Math.floor(daysAlive))} label="days lived" />
        <StatCard value={fmt(weeksAlive)} label="weeks lived" />
        <StatCard value={fmt(totalWeeks - weeksAlive)} label="weeks ahead" />
        <StatCard value={fmt(hours)} label="hours lived" />
        <StatCard value={fmt(months)} label="months old" />
      </div>

      <div className={styles.card}>
        <div className={styles.sectionLabel}>milestones</div>
        {mrow('next birthday', nextBday)}
        {mrow(`turning ${nextDec}`, nextDecDate)}
        {mrow('1,000th week alive', milestone1000w)}
        {mrow('10,000th day alive', milestone10000d)}
        {mrow('retirement at 60', retirement)}
      </div>

      <div className={styles.sectionLabel}>fun facts</div>
      <div className={styles.quirkyGrid}>
        {quirky.map(q => (
          <div className={styles.quirkyCard} key={q.l}>
            <span className={styles.quirkyVal}>{q.v}</span>
            <span className={styles.quirkyLbl}>{q.l}</span>
          </div>
        ))}
      </div>

      <div className={styles.nudge}>
        <p className={styles.nudgeText}>{NUDGES[qi](satLeft)}</p>
        <p className={styles.nudgeQuote}>{QUOTES[qi]}</p>
      </div>

      <button className={styles.copyBtn} onClick={copyStats} aria-live="polite">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <rect x="1" y="4" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
          <path d="M4 4V2.5A1.5 1.5 0 015.5 1H11.5A1.5 1.5 0 0113 2.5V8.5A1.5 1.5 0 0111.5 10H10" stroke="currentColor" strokeWidth="1.2"/>
        </svg>
        {copied ? 'copied!' : 'copy life stats'}
      </button>
    </div>
  )
}
