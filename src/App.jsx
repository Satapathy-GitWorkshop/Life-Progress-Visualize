import React from 'react'
import InputForm from './components/InputForm'
import OverviewTab from './components/OverviewTab'
import WeekGridTab from './components/WeekGridTab'
import HealthTab from './components/HealthTab'
import WhatIfTab from './components/WhatIfTab'
import { calcLife } from './utils/lifeCalc'
import styles from './App.module.css'

const TABS = [
  { id: 'overview', label: 'overview' },
  { id: 'grid', label: 'week grid' },
  { id: 'health', label: 'health' },
  { id: 'whatif', label: 'what if' },
]

export default function App() {
  const [data, setData] = React.useState(null)
  const [activeTab, setActiveTab] = React.useState('overview')

  function handleSubmit({ name, dob, exp, sleep }) {
    const result = calcLife(dob, exp, sleep)
    setData({ ...result, name })
    setActiveTab('overview')
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  return (
    <div className={styles.app}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>life progress</p>
        <h1 className={styles.title}>your life,<br />visualized</h1>
        <p className={styles.subtitle}>every week · every milestone · no sugarcoating</p>
      </header>

      <main className={styles.main}>
        <div className={styles.inputCard}>
          <InputForm onSubmit={handleSubmit} />
        </div>

        {data && (
          <section id="results" className={styles.results} aria-label="Your life stats">
            <nav className={styles.tabRow} aria-label="Result sections">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                  aria-selected={activeTab === tab.id}
                  role="tab"
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className={styles.panel}>
              {activeTab === 'overview' && <OverviewTab data={data} />}
              {activeTab === 'grid' && <WeekGridTab data={data} />}
              {activeTab === 'health' && <HealthTab data={data} />}
              {activeTab === 'whatif' && <WhatIfTab data={data} />}
            </div>
          </section>
        )}
      </main>

      <footer className={styles.footer}>
        <p>built with React · all calculations are estimates</p>
      </footer>
    </div>
  )
}
