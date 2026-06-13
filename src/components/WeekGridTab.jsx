import React from 'react'
import { fmt } from '../utils/lifeCalc'
import styles from './WeekGridTab.module.css'

export default function WeekGridTab({ data }) {
  const { weeksAlive, totalWeeks } = data
  const total = Math.min(totalWeeks, 5200)

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.sectionLabel}>life in weeks</span>
        <span className={styles.legend}>
          {fmt(weeksAlive)} lived · {fmt(totalWeeks - weeksAlive)} ahead
        </span>
      </div>

      <div className={styles.grid} role="img" aria-label={`Week grid showing ${weeksAlive} weeks lived out of ${totalWeeks} total weeks`}>
        {Array.from({ length: total }).map((_, i) => {
          const lived = i < weeksAlive
          const current = i === weeksAlive
          return (
            <div
              key={i}
              className={`${styles.dot} ${lived ? styles.lived : current ? styles.current : styles.future}`}
              title={`week ${i + 1}`}
            />
          )
        })}
      </div>

      <div className={styles.legendRow}>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.lived}`} />
          lived
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.future}`} />
          remaining
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.current}`} />
          now
        </span>
      </div>
    </div>
  )
}
