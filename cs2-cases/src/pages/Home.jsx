import { Link } from 'react-router'
import Banner from '../components/Banner'

export default function Home() {
  return (
    <div>
      <Banner
        title="CS2 Case Opening Simulator"
        subtitle="Open cases, collect skins and manage your inventory."
      >
        <Link to="/cases" className="button green">
          Open a case
        </Link>
      </Banner>

      <section className="section">
        <h2 className="section-title">How it works</h2>
        <div className="steps">
          <div className="step">
            <span>1</span>
            <h3>Choose a case</h3>
            <p>Pick one of the cases and see what can drop.</p>
          </div>
          <div className="step">
            <span>2</span>
            <h3>Unlock it</h3>
            <p>Watch the reel spin. Rare skins are really rare.</p>
          </div>
          <div className="step">
            <span>3</span>
            <h3>Collect skins</h3>
            <p>Keep notes on your skins or sell them again.</p>
          </div>
        </div>
      </section>
    </div>
  )
}