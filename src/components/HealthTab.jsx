import React from 'react'
import { fmt } from '../utils/lifeCalc'
import BarRow from './BarRow'
import StatCard from './StatCard'
import styles from './HealthTab.module.css'

function MiniDonut({ pct, color, bg, label, value }) {
  const r = 28, cx = 36, cy = 36
  const circ = 2 * Math.PI * r
  const offset = circ - (circ * Math.min(100, pct)) / 100
  return (
    <div className={styles.donut}>
      <svg width="72" height="72" viewBox="0 0 72 72" role="img" aria-label={`${label}: ${Math.round(pct)}%`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={bg} strokeWidth="9" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="9"
          strokeDasharray={circ.toFixed(2)} strokeDashoffset={offset.toFixed(2)}
          strokeLinecap="round" transform={`rotate(-90 ${cx} ${cy})`} />
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize="11" fontWeight="500" fill={color}>
          {Math.round(pct)}%
        </text>
      </svg>
      <span className={styles.donutLabel}>{label}</span>
      <span className={styles.donutVal}>{value}</span>
    </div>
  )
}

export default function HealthTab({ data }) {
  const { daysAlive, sleepHrs } = data
  const [sliderSleep, setSliderSleep] = React.useState(sleepHrs)

  const sleepPct = Math.round(sliderSleep / 24 * 100)
  const awakePct = Math.round((24 - sliderSleep) / 24 * 100)
  const vsPct = Math.min(100, Math.round(sliderSleep / 8 * 100))

  const lost = Math.max(0, 8 - sliderSleep)
  const extra = Math.max(0, sliderSleep - 8)
  let sleepMsg = ''
  if (lost > 0)
    sleepMsg = `at ${sliderSleep}h/night you've missed ~${fmt(Math.round(daysAlive * lost))} hours of rest — that's ${fmt(Math.round(daysAlive * lost / 24))} extra days awake.`
  else if (extra > 0)
    sleepMsg = `at ${sliderSleep}h/night you have ${fmt(Math.round(daysAlive * extra))} extra sleep hours — ${fmt(Math.round(daysAlive * extra / 24))} additional days rested.`
  else
    sleepMsg = `you're hitting the ideal 8h/night! that's ${fmt(Math.round(daysAlive * 8))} hours of quality sleep over your lifetime.`

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.sectionLabel}>daily time split</div>
        <div className={styles.donuts}>
          <MiniDonut pct={sleepPct} color="#534AB7" bg="#EEEDFE" label="sleep" value={`${sliderSleep}h`} />
          <MiniDonut pct={awakePct} color="#0F6E56" bg="#E1F5EE" label="awake" value={`${24 - sliderSleep}h`} />
          <MiniDonut pct={vsPct} color="#993556" bg="#FBEAF0" label="vs ideal" value="8h ideal" />
        </div>
        <div className={styles.sectionLabel} style={{ marginTop: '1rem' }}>daily breakdown</div>
        <BarRow label="sleep" value={sleepPct} color="#534AB7" />
        <BarRow label="productive" value={Math.round(8 / 24 * 100)} color="#0F6E56" />
        <BarRow label="leisure" value={Math.round(3 / 24 * 100)} color="#993556" />
        <BarRow label="meals/travel" value={Math.round(2 / 24 * 100)} color="#BA7517" />
      </div>

      <div className={styles.card}>
        <div className={styles.sectionLabel}>lifetime health numbers</div>
        <div className={styles.statGrid}>
          <StatCard value={`${fmt(Math.round(daysAlive * sleepHrs))}h`} label="hours slept total" />
          <StatCard value={`${fmt(Math.round(daysAlive * (24 - sleepHrs)))}h`} label="hours awake total" />
          <StatCard value={fmt(Math.round(daysAlive * 3))} label="litres of water" />
          <StatCard value={fmt(Math.round(daysAlive * 8000))} label="calories consumed" />
          <StatCard value={`${fmt(Math.round(daysAlive * 0.4))}kg`} label="food consumed" />
          <StatCard value={fmt(Math.round(daysAlive * 7000))} label="steps taken (est.)" />
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.sectionLabel}>adjust sleep and see the impact</div>
        <div className={styles.sliderRow}>
          <label htmlFor="sleepSlider" className={styles.sliderLabel}>hrs sleep / night</label>
          <input
            id="sleepSlider"
            type="range" min="4" max="12" step="1"
            value={sliderSleep}
            onChange={e => setSliderSleep(Number(e.target.value))}
          />
          <span className={styles.sliderOut}>{sliderSleep}</span>
        </div>
        <p className={styles.sleepMsg}>{sleepMsg}</p>
      </div>
    </div>
  )
}
