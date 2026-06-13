import styles from './BarRow.module.css'

export default function BarRow({ label, value, color = 'var(--purple-600)' }) {
  const pct = Math.min(100, Math.max(0, parseFloat(value)))
  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>
      <div className={styles.bg} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className={styles.fg} style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className={styles.val} style={{ color }}>{pct.toFixed(1)}%</span>
    </div>
  )
}
