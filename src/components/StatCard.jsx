import styles from './StatCard.module.css'

export default function StatCard({ value, label, accent }) {
  return (
    <div className={`${styles.card} ${accent ? styles.accent : ''}`}>
      <span className={styles.val}>{value}</span>
      <span className={styles.lbl}>{label}</span>
    </div>
  )
}
