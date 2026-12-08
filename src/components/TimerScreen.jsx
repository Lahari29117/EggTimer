import PixelEgg from './PixelEgg'
import { formatTime } from '../data/eggTypes'

function TimerScreen({ egg, remaining, paused, onPause, onReset, onBack }) {
  const progress = egg.duration ? remaining / egg.duration : 0
  const filledBlocks = Math.ceil(progress * 14)

  return (
    <section className="screen screen--timer">
      <div className="screen-kicker"><span>03</span> COOKING MODE <i className={paused ? 'is-paused' : ''}>{paused ? 'PAUSED' : 'LIVE'}</i></div>
      <div className="timer-heading">
        <div>
          <p className="pixel-label">CURRENT MISSION</p>
          <h2>{egg.name.toUpperCase()}<br /><em>BOILED</em></h2>
        </div>
        <span className="timer-badge">{egg.displayDuration}<small>SET</small></span>
      </div>

      <div className={`cooking-scene ${paused ? 'is-paused' : ''}`}>
        <div className="steam steam--one" />
        <div className="steam steam--two" />
        <div className="steam steam--three" />
        <span className="bubble bubble--one" />
        <span className="bubble bubble--two" />
        <span className="bubble bubble--three" />
        <div className="pot-lid" />
        <div className="pot">
          <div className="pot-rim" />
          <div className="pot-water" />
          <PixelEgg variant={egg.yolk} size="small" className="pot-egg" />
          <div className="pot-body" />
          <div className="pot-handle pot-handle--left" />
          <div className="pot-handle pot-handle--right" />
        </div>
        <div className="scene-caption">{paused ? 'POT ON HOLD' : 'GENTLE SIMMER'}</div>
      </div>

      <div className="countdown-wrap">
        <div className="countdown-glow" aria-hidden="true" />
        <div className="countdown">{formatTime(remaining)}</div>
        <div className="progress-row" role="progressbar" aria-label="Cooking progress" aria-valuemin="0" aria-valuemax={egg.duration} aria-valuenow={remaining}>
          <span className="progress-bracket">[</span>
          {Array.from({ length: 14 }, (_, index) => (
            <span key={index} className={`progress-block ${index < filledBlocks ? 'is-filled' : ''}`} />
          ))}
          <span className="progress-bracket">]</span>
        </div>
        <div className="progress-labels"><span>START</span><span>{paused ? 'PAUSED' : 'TIME LEFT'}</span><span>DONE</span></div>
      </div>

      <div className="timer-controls">
        <button className="pixel-button pixel-button--primary" type="button" onClick={onPause}>
          <span className="control-glyph">{paused ? '▶' : 'Ⅱ'}</span>{paused ? 'RESUME' : 'PAUSE'}
        </button>
        <button className="pixel-button pixel-button--secondary" type="button" onClick={onReset}>
          <span className="control-glyph">↻</span> RESET
        </button>
        <button className="text-button timer-back" type="button" onClick={onBack}>‹ BACK</button>
      </div>
    </section>
  )
}

export default TimerScreen
