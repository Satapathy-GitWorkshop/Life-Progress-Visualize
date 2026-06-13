export function calcLife(dob, exp, sleepHrs) {
  const birth = new Date(dob)
  const now = new Date()
  const msAlive = now - birth
  const totalMs = exp * 365.25 * 24 * 3600 * 1000
  const pct = Math.min(100, (msAlive / totalMs) * 100)
  const daysAlive = msAlive / (1000 * 60 * 60 * 24)
  const weeksAlive = Math.floor(daysAlive / 7)
  const totalWeeks = Math.round(exp * 52.18)

  const years =
    now.getFullYear() -
    birth.getFullYear() -
    (now < new Date(now.getFullYear(), birth.getMonth(), birth.getDate()) ? 1 : 0)
  const months = Math.floor(daysAlive / 30.44)
  const hours = Math.floor(daysAlive * 24)

  const nextBday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate())
  if (nextBday <= now) nextBday.setFullYear(now.getFullYear() + 1)
  const daysToB = Math.ceil((nextBday - now) / (1000 * 60 * 60 * 24))
  const isBday = daysToB >= 365

  const yearStart = new Date(now.getFullYear(), 0, 1)
  const yearEnd = new Date(now.getFullYear() + 1, 0, 1)
  const yearPct = ((now - yearStart) / (yearEnd - yearStart)) * 100
  const dayPct = ((now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400) * 100
  const weekPct = (((now.getDay() === 0 ? 7 : now.getDay()) - 1 + now.getHours() / 24) / 7) * 100

  const milestone1000w = new Date(birth.getTime() + 1000 * 7 * 24 * 3600 * 1000)
  const milestone10000d = new Date(birth.getTime() + 10000 * 24 * 3600 * 1000)
  const retirement = new Date(birth.getTime() + 60 * 365.25 * 24 * 3600 * 1000)
  const nextDec = Math.ceil((years + 1) / 10) * 10
  const nextDecDate = new Date(birth.getFullYear() + nextDec, birth.getMonth(), birth.getDate())

  return {
    birth, now, dob, exp, sleepHrs,
    msAlive, totalMs, pct, daysAlive,
    weeksAlive, totalWeeks, years, months, hours,
    nextBday, daysToB, isBday,
    yearPct, dayPct, weekPct,
    milestone1000w, milestone10000d, retirement, nextDec, nextDecDate,
  }
}

export function fmt(n) {
  return Math.round(n).toLocaleString()
}

export function diffDays(date, now) {
  return Math.abs(Math.round((date - now) / (1000 * 60 * 60 * 24)))
}

// export const WORLD_EVENTS = [
//   { y: 1990, e: 'The World Wide Web invented by Tim Berners-Lee' },
//   { y: 1991, e: 'Soviet Union officially dissolved' },
//   { y: 1993, e: 'Mosaic browser launched — internet went visual' },
//   { y: 1994, e: 'Amazon founded by Jeff Bezos' },
//   { y: 1995, e: 'Windows 95, eBay, and JavaScript all launched' },
//   { y: 1997, e: 'Deep Blue defeated chess world champion Kasparov' },
//   { y: 1998, e: 'Google founded in a Menlo Park garage' },
//   { y: 2001, e: 'Wikipedia launched; 9/11 attacks shook the world' },
//   { y: 2004, e: 'Facebook launched from a Harvard dorm room' },
//   { y: 2005, e: 'YouTube founded; first video uploaded' },
//   { y: 2007, e: 'First iPhone unveiled by Steve Jobs' },
//   { y: 2008, e: 'Global financial crisis; Barack Obama elected' },
//   { y: 2009, e: 'Bitcoin launched by Satoshi Nakamoto' },
//   { y: 2010, e: 'Instagram and the iPad both launched' },
//   { y: 2011, e: 'Steve Jobs passed away; Arab Spring unfolded' },
//   { y: 2012, e: 'SpaceX first private company to dock with ISS' },
//   { y: 2015, e: 'Paris climate agreement signed globally' },
//   { y: 2016, e: 'Brexit vote; AlphaGo beat world Go champion' },
//   { y: 2019, e: 'First ever black hole photograph captured' },
//   { y: 2020, e: 'COVID-19 pandemic declared; global lockdowns began' },
//   { y: 2021, e: 'COVID vaccines rolled out; James Webb Telescope launched' },
//   { y: 2022, e: 'Russia invaded Ukraine; ChatGPT launched by OpenAI' },
//   { y: 2023, e: 'AI revolution — GPT-4, Gemini, and Claude released' },
//   { y: 2024, e: 'AI went mainstream; GLP-1 drugs; Paris Olympics' },
//   { y: 2025, e: 'Agentic AI era began; humanoid robots entered factories' },
//   { y: 2026, e: 'AI agents handle real-world tasks; space tourism expanded' },
// ]

export const NUDGES = [
  (satLeft) => `you have ~${fmt(satLeft)} saturdays left. make them count.`,
  (weeksLeft) => `${fmt(weeksLeft)} weeks is a lot — until it isn't. start now.`,
  (pct) => `${Math.round(pct)}% done. the best chapters are still unwritten.`,
  (days) => `you've lived ${fmt(days)} days. what will you do with the next one?`,
]

export const QUOTES = [
  '"the time you enjoy wasting is not wasted time." — bertrand russell',
  '"life is what happens when you\'re busy making other plans." — john lennon',
  '"do not squander time, for that is the stuff life is made of." — benjamin franklin',
  '"it\'s not the years in your life, it\'s the life in your years." — abraham lincoln',
]
