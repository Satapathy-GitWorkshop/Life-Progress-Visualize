import React from 'react'
import { fmt } from '../utils/lifeCalc'
import styles from './WhatIfTab.module.css'

export default function WhatIfTab({ data }) {
  const { daysAlive, weeksAlive, years, exp, sleepHrs } = data
  const [wiExp, setWiExp] = React.useState(exp)
  const [wiSleep, setWiSleep] = React.useState(sleepHrs)
  const [wiEx, setWiEx] = React.useState(3)

  const sBonus = wiSleep >= 8 ? 2 : wiSleep <= 5 ? -3 : 0
  const eBonus = wiEx >= 5 ? 3 : wiEx <= 1 ? -2 : 0
  const adjusted = wiExp + sBonus + eBonus
  const pct = Math.min(100, (daysAlive / (adjusted * 365.25)) * 100).toFixed(1)
  const weeksLeft = Math.max(0, Math.round(adjusted * 52.18) - weeksAlive)
  const daysLeft = Math.max(0, Math.round(adjusted * 365.25 - daysAlive))
  const yearsLeft = Math.max(0, adjusted - years)

  function bonusLabel(val) {
    if (val > 0) return `+${val} years`
    if (val < 0) return `${val} years`
    return 'neutral'
  }

  const rows = [
    { l: 'adjusted life expectancy', v: `${adjusted} years` },
    { l: '% of life lived (adjusted)', v: `${pct}%` },
    { l: 'years remaining', v: `${yearsLeft} years` },
    { l: 'weeks remaining', v: fmt(weeksLeft) },
    { l: 'days remaining', v: fmt(daysLeft) },
    { l: 'sleep impact', v: bonusLabel(sBonus) },
    { l: 'exercise impact', v: bonusLabel(eBonus) },
    { l: 'saturdays left', v: fmt(weeksLeft) },
  ]

  return (
    <div className={styles.card}>
      <div className={styles.sectionLabel}>simulator — adjust and see your future</div>

      <div className={styles.sliderRow}>
        <label htmlFor="wiExp" className={styles.sliderLabel}>life expectancy</label>
        <input id="wiExp" type="range" min="50" max="120" step="1" value={wiExp} onChange={e => setWiExp(Number(e.target.value))} />
        <span className={styles.sliderOut}>{wiExp}</span>
      </div>

      <div className={styles.sliderRow}>
        <label htmlFor="wiSleep" className={styles.sliderLabel}>sleep hrs / night</label>
        <input id="wiSleep" type="range" min="4" max="12" step="1" value={wiSleep} onChange={e => setWiSleep(Number(e.target.value))} />
        <span className={styles.sliderOut}>{wiSleep}</span>
      </div>

      <div className={styles.sliderRow}>
        <label htmlFor="wiEx" className={styles.sliderLabel}>exercise days / wk</label>
        <input id="wiEx" type="range" min="0" max="7" step="1" value={wiEx} onChange={e => setWiEx(Number(e.target.value))} />
        <span className={styles.sliderOut}>{wiEx}</span>
      </div>

      <div className={styles.results}>
        {rows.map(r => (
          <div className={styles.row} key={r.l}>
            <span className={styles.rowLabel}>{r.l}</span>
            <span className={styles.rowVal}>{r.v}</span>
          </div>
        ))}
      </div>

      {(sBonus !== 0 || eBonus !== 0) && (
        <div className={styles.insight}>
          {sBonus < 0 && <p>sleeping only {wiSleep}h/night could reduce your lifespan by ~{Math.abs(sBonus)} years.</p>}
          {sBonus > 0 && <p>great sleep habits could add ~{sBonus} years to your life.</p>}
          {eBonus < 0 && <p>low exercise frequency could reduce your lifespan by ~{Math.abs(eBonus)} years.</p>}
          {eBonus > 0 && <p>regular exercise could add ~{eBonus} years to your life.</p>}
        </div>
      )}
    </div>
  )
}
