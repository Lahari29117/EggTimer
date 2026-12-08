import { useCallback, useEffect, useRef, useState } from 'react'
import { eggTypes } from './data/eggTypes'
import HomeScreen from './components/HomeScreen'
import EggSelection from './components/EggSelection'
import TimerScreen from './components/TimerScreen'
import TimerComplete from './components/TimerComplete'
import PixelClouds from './components/PixelClouds'

function App() {
  const [screen, setScreen] = useState('home')
  const [selectedEgg, setSelectedEgg] = useState(null)
  const [remaining, setRemaining] = useState(0)
  const [endAt, setEndAt] = useState(null)
  const [paused, setPaused] = useState(false)
  const [pausedRemaining, setPausedRemaining] = useState(0)
  const alarmContextRef = useRef(null)
  const alarmIntervalRef = useRef(null)

  const stopAlarm = useCallback(() => {
    if (alarmIntervalRef.current) {
      window.clearInterval(alarmIntervalRef.current)
      alarmIntervalRef.current = null
    }
    if (alarmContextRef.current) {
      alarmContextRef.current.close().catch(() => {})
      alarmContextRef.current = null
    }
  }, [])

  const playAlarm = useCallback(() => {
    stopAlarm()
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) return
      const context = new AudioContext()
      alarmContextRef.current = context
      const beep = () => {
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        oscillator.type = 'square'
        oscillator.frequency.setValueAtTime(740, context.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(980, context.currentTime + 0.12)
        gain.gain.setValueAtTime(0.0001, context.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.18)
        oscillator.connect(gain)
        gain.connect(context.destination)
        oscillator.start()
        oscillator.stop(context.currentTime + 0.2)
      }
      beep()
      alarmIntervalRef.current = window.setInterval(beep, 850)
    } catch {
      // Audio is a progressive enhancement; the completion state still works.
    }
  }, [stopAlarm])

  useEffect(() => () => stopAlarm(), [stopAlarm])

  useEffect(() => {
    if (screen !== 'timer' || paused || !endAt) return undefined

    const tick = () => {
      const next = Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
      setRemaining(next)
      if (next === 0) {
        setPaused(false)
        setScreen('complete')
        playAlarm()
      }
    }

    tick()
    const interval = window.setInterval(tick, 250)
    return () => window.clearInterval(interval)
  }, [endAt, paused, playAlarm, screen])

  const startEgg = (egg) => {
    stopAlarm()
    setSelectedEgg(egg)
    setRemaining(egg.duration)
    setPausedRemaining(egg.duration)
    setEndAt(Date.now() + egg.duration * 1000)
    setPaused(false)
    setScreen('timer')
  }

  const goToSelection = () => {
    stopAlarm()
    setScreen('selection')
  }

  const togglePause = () => {
    if (!selectedEgg) return
    if (paused) {
      const nextEndAt = Date.now() + pausedRemaining * 1000
      setEndAt(nextEndAt)
      setRemaining(pausedRemaining)
      setPaused(false)
      return
    }
    const liveRemaining = endAt ? Math.max(0, Math.ceil((endAt - Date.now()) / 1000)) : remaining
    setPausedRemaining(liveRemaining)
    setRemaining(liveRemaining)
    setPaused(true)
  }

  const resetTimer = () => {
    if (!selectedEgg) return
    const nextEndAt = Date.now() + selectedEgg.duration * 1000
    setEndAt(nextEndAt)
    setRemaining(selectedEgg.duration)
    setPausedRemaining(selectedEgg.duration)
    setPaused(false)
  }

  const backToSelection = () => {
    stopAlarm()
    setPaused(false)
    setScreen('selection')
  }

  const finish = () => {
    stopAlarm()
    setScreen('home')
    setSelectedEgg(null)
  }

  return (
    <div className="app-viewport">
      <PixelClouds />
      <div className="app-shell">
        <header className="window-bar">
          <div className="window-brand">
            <span className="brand-mark" aria-hidden="true">◈</span>
            <span>KITCHEN QUEST</span>
          </div>
          <div className="window-controls" aria-hidden="true">
            <span>_</span><span>□</span><span>×</span>
          </div>
        </header>

        <main className="app-body">
          {screen === 'home' && <HomeScreen onStart={goToSelection} />}
          {screen === 'selection' && (
            <EggSelection eggs={eggTypes} onSelect={startEgg} onBack={() => setScreen('home')} />
          )}
          {screen === 'timer' && selectedEgg && (
            <TimerScreen
              egg={selectedEgg}
              remaining={remaining}
              paused={paused}
              onPause={togglePause}
              onReset={resetTimer}
              onBack={backToSelection}
            />
          )}
          {screen === 'complete' && selectedEgg && (
            <TimerComplete egg={selectedEgg} onDone={finish} onBoilAnother={goToSelection} />
          )}
        </main>
        <footer className="app-footer">
          <span className="footer-dot" />
          <span>SMALL TIMER / BIG COZY ENERGY</span>
          <span className="footer-dot" />
        </footer>
      </div>
    </div>
  )
}

export default App
