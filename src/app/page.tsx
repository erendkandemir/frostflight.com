import { rankings } from './rankings';

function Movement({ direction }: { direction: 'up' | 'down' }) {
  return (
    <span className={`movement ${direction}`} aria-label={`Moved ${direction}`}>
      <svg viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d={direction === 'up' ? 'M22 37V7M9 20 22 7l13 13' : 'M22 7v30M9 24l13 13 13-13'} stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <main className="page">
      <header className="masthead">
        <span className="house">penny road<br />sigmas</span>
        <span className="domain">frostflight.com</span>
      </header>
      <section className="intro" aria-labelledby="title">
        <div className="title-wrap">
          <h1 id="title">the opp<br /><span className="title-second">list<span className="period">.</span></span></h1>
        </div>
        <div className="aside">
          <p className="note">couldn’t be asked to buy a new domain, so we’re just repurposing this one.</p>
          <div className="live"><span className="live-dot" aria-hidden="true" /> live ranking</div>
        </div>
      </section>
      <section className="ranking-section" aria-label="Top five opps">
        <ol className="rankings">
          {rankings.map((entry, index) => (
            <li className={`rank rank-${index + 1}`} key={index}>
              <div className="rank-top">
                <span className="number" aria-hidden="true">{index + 1}</span>
                <Movement direction={entry.movement} />
              </div>
              <div className="rank-info">
                <p className="rank-name" aria-label={entry.name ? undefined : 'Name blank'}>{entry.name}</p>
                <p className="rank-reason" aria-label={entry.reason ? undefined : 'Reason blank'}>{entry.reason}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
