function PixelEgg({ variant = 'unboiled', size = 'medium', className = '' }) {
  return (
    <div className={`pixel-egg pixel-egg--${size} pixel-egg--${variant} ${className}`} aria-hidden="true">
      <span className="egg-shell">
        <span className="egg-shine" />
        <span className="egg-yolk">
          <span className="yolk-glint" />
        </span>
        <span className="egg-shadow" />
      </span>
    </div>
  )
}

export default PixelEgg
