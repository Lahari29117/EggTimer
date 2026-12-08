import PixelEgg from './PixelEgg'

function TimerComplete({ egg, onDone, onBoilAnother }) {
  return (
    <section className="screen screen--complete">
      <div className="screen-kicker"><span>04</span> MISSION COMPLETE <i>★</i></div>
      <div className="ready-burst" aria-hidden="true"><span>✦</span><span>✹</span><span>✦</span></div>
      <div className="ready-egg-wrap">
        <PixelEgg variant={egg.yolk} size="large" className="ready-egg" />
        <div className="ready-shadow" />
      </div>
      <p className="pixel-label complete-label">{egg.label.toUpperCase()}</p>
      <h2 className="ready-title">EGG'S<br /><em>READY!</em></h2>
      <p className="ready-copy">The perfect little<br />moment has arrived.</p>
      <div className="complete-actions">
        <button className="pixel-button pixel-button--primary" type="button" onClick={onDone}>
          <span className="control-glyph">✓</span> DONE
        </button>
        <button className="pixel-button pixel-button--secondary" type="button" onClick={onBoilAnother}>
          <span className="control-glyph">↻</span> BOIL ANOTHER
        </button>
      </div>
    </section>
  )
}

export default TimerComplete
