import EggOption from './EggOption'

function EggSelection({ eggs, onSelect, onBack }) {
  return (
    <section className="screen screen--selection">
      <div className="screen-kicker"><span>02</span> CHOOSE YOUR EGG</div>
      <div className="selection-heading">
        <h2>HOW DO YOU<br /><em>LIKE IT?</em></h2>
        <p>Pick a doneness.<br />We’ll watch the pot.</p>
      </div>
      <div className="egg-grid">
        {eggs.map((egg) => <EggOption key={egg.id} egg={egg} onSelect={onSelect} />)}
      </div>
      <button className="text-button back-button" type="button" onClick={onBack}>
        <span>‹</span> BACK TO START
      </button>
    </section>
  )
}

export default EggSelection
