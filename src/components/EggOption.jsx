import PixelEgg from './PixelEgg'

function EggOption({ egg, onSelect }) {
  return (
    <button className="egg-option" type="button" onClick={() => onSelect(egg)} aria-label={`${egg.label}, ${egg.displayDuration}`}>
      <div className="egg-option-topline">
        <span className="egg-option-index">{egg.id === 'extra-hard' ? '04' : `0${['soft', 'medium', 'hard'].indexOf(egg.id) + 1}`}</span>
        <span className="egg-option-time">{egg.displayDuration}</span>
      </div>
      <div className="egg-option-visual">
        <PixelEgg variant={egg.yolk} size="medium" />
      </div>
      <div className="egg-option-info">
        <strong>{egg.name.toUpperCase()}</strong>
        <span>{egg.descriptor}</span>
      </div>
      <span className="egg-option-select">SELECT <b>›</b></span>
    </button>
  )
}

export default EggOption
