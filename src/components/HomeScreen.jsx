import PixelEgg from './PixelEgg'

function HomeScreen({ onStart }) {
  return (
    <section className="screen screen--home">
      <div className="screen-kicker"><span>01</span> START MENU</div>
      <div className="home-copy">
        <p className="pixel-label">TINY TIMER / HAPPY EGGS</p>
        <h1>EGG<br /><em>TIMER</em></h1>
        <p className="home-subtitle">Your pocket-sized<br />boil companion.</p>
      </div>

      <div className="home-eggs" aria-label="A raw egg and a boiled egg">
        <div className="home-egg home-egg--raw">
          <PixelEgg variant="unboiled" size="large" />
          <span className="egg-caption">RAW</span>
        </div>
        <div className="home-spark">✦</div>
        <div className="home-egg home-egg--boiled">
          <PixelEgg variant="golden" size="large" />
          <span className="egg-caption">READY</span>
        </div>
      </div>

      <button className="pixel-button pixel-button--primary home-cta" type="button" onClick={onStart}>
        <span className="button-icon">🥚</span>
        <span>BOIL EGG</span>
        <span className="button-arrow">›</span>
      </button>

      <div className="home-tip"><span>TIP</span> Keep this little window open while you work.</div>
    </section>
  )
}

export default HomeScreen
