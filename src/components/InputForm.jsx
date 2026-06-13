import React from 'react'
import styles from './InputForm.module.css'

export default function InputForm({ onSubmit }) {
  const [name, setName] = React.useState('')
  const [dob, setDob] = React.useState('')
  const [exp, setExp] = React.useState(80)
  const [sleep, setSleep] = React.useState(7)
  const [error, setError] = React.useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!dob) { setError('please enter your date of birth'); return }
    if (new Date(dob) >= new Date()) { setError('date of birth must be in the past'); return }
    setError('')
    onSubmit({ name: name.trim() || 'you', dob, exp: parseInt(exp), sleep: parseInt(sleep) })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="uname" className={styles.label}>your name</label>
          <input
            id="uname" type="text" placeholder="e.g. Aryan"
            value={name} onChange={e => setName(e.target.value)}
            autoComplete="given-name"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="udob" className={styles.label}>date of birth</label>
          <input
            id="udob" type="date" required
            value={dob} onChange={e => setDob(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
          />
        </div>
      </div>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="uexp" className={styles.label}>life expectancy (yrs)</label>
          <input
            id="uexp" type="number" min="40" max="120" step="1"
            value={exp} onChange={e => setExp(e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="usleep" className={styles.label}>sleep hrs / night</label>
          <input
            id="usleep" type="number" min="3" max="12" step="1"
            value={sleep} onChange={e => setSleep(e.target.value)}
          />
        </div>
      </div>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button type="submit" className={styles.btn}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <polygon points="3,1 13,7 3,13" fill="currentColor"/>
        </svg>
        visualize my life
      </button>
    </form>
  )
}
