'use client';

import { useEffect, useState } from 'react';
import { rankings } from './rankings';

// Enter the date here whenever you change the rankings, e.g. '08/12/2026'.
const LAST_UPDATED = '';

function Clock() {
  const [time, setTime] = useState('--:--:--');
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit',
      second: '2-digit', hourCycle: 'h23',
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <time className="clock" id="uk-clock" aria-label="Current UK time">{time}</time>;
}

function Torch({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`torch torch-${side}`} aria-hidden="true">
      <div className="torch-halo" />
      <svg viewBox="0 0 100 188" fill="none">
        <g className="flame flame-outer">
          <path d="M50 9C70 40 45 44 65 66C73 53 78 45 77 33C108 70 96 106 68 118C40 132 9 111 8 87C6 71 19 55 24 37C24 54 30 66 34 64C25 37 47 34 50 9Z" fill="#ff4a19" stroke="#220f0c" strokeWidth="3" strokeLinejoin="round" />
          <path className="flame-middle" d="M51 45C66 67 55 74 67 87C73 81 76 73 77 67C87 95 73 116 51 119C29 122 18 100 27 77C33 83 35 88 38 88C35 69 46 66 51 45Z" fill="#ffaf2e"/>
          <path className="flame-core" d="M50 79C58 90 68 98 62 110C57 121 42 120 39 110C35 99 45 92 50 79Z" fill="#fff3b0"/>
        </g>
        <path d="M37 120H63L58 170L50 179L42 170Z" fill="#523323" stroke="#190d09" strokeWidth="4"/>
        <path d="M23 110H77L66 132H34Z" fill="#9c8068" stroke="#190d09" strokeWidth="4"/>
        <path d="M31 116H69M39 141L60 148M40 153L59 160" stroke="#d2ae80" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

function Guard() {
  return (
    <div className="guard-track">
      <div className="guard-patrol">
        <div className="guard-character">
          <div className="guard-shadow" />
          <svg className="guard-art" viewBox="0 0 190 184" aria-hidden="true">
            <g stroke="#21110d" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
              <path className="guard-tail" d="M62 112C15 130 9 94 30 78L16 76L29 57L43 83L33 81C23 97 38 112 56 98" fill="#c83f24"/>
              <g className="guard-leg leg-left"><path d="M73 124L66 151L57 163Q57 173 83 173L90 158L91 129" fill="#b83423"/><path d="M59 165L83 165" fill="none"/></g>
              <g className="guard-leg leg-right"><path d="M103 124L107 151L103 165Q103 175 130 170L130 157L121 129" fill="#e6542f"/><path d="M107 165H127" fill="none"/></g>
              <path d="M60 84Q47 88 44 108L42 130L59 138L65 117L79 105" fill="#b83423"/>
              <g className="guard-body">
                <path d="M66 86Q57 106 62 127Q83 144 125 128L128 101Q123 83 106 79Z" fill="#df4728"/>
                <path d="M76 103Q78 123 96 127Q113 127 116 104" fill="#f27d3e" stroke="none"/>
                <path d="M60 124Q91 136 126 124L125 137Q95 148 64 137Z" fill="#4d2922"/>
                <rect x="87" y="128" width="19" height="15" rx="2" fill="#f0b449"/>
              </g>
              <g className="guard-arm">
                <path d="M119 88Q137 85 144 105L153 123L137 132L121 111" fill="#e6542f"/>
                <path d="M139 119Q153 116 157 128L153 137L141 137L135 128Z" fill="#f27d3e"/>
                <g className="keys" fill="none" stroke="#f0bd60" strokeWidth="4"><circle cx="150" cy="143" r="7"/><path d="M146 149L140 163H135M154 149L158 164H163"/></g>
              </g>
              <g className="guard-head">
                <path d="M70 40Q48 31 52 8Q73 28 83 29M108 30Q132 23 136 7Q147 34 122 46" fill="#eac995"/>
                <path d="M66 40L42 34L49 60L65 66M123 41L148 35L143 62L126 66" fill="#c83f24"/>
                <path d="M59 43Q66 27 94 27Q127 27 134 49L130 77Q119 96 96 96Q68 96 57 77Z" fill="#e6542f"/>
                <path d="M69 52L91 58L83 68L70 63ZM121 52L100 58L108 68L120 63Z" fill="#ffe8a2" strokeWidth="3"/>
                <path d="M83 57L81 64M109 57L110 64" strokeWidth="4"/>
                <path d="M93 63L89 72L101 71" fill="#b83423" strokeWidth="3"/>
                <path d="M73 77Q95 71 118 76Q110 91 94 88Q81 89 73 77Z" fill="#21110d" strokeWidth="2"/>
                <path d="M79 77L85 84L91 77M106 76L111 83L116 76" fill="#fff0cc" stroke="none"/>
                <path d="M65 43L88 51M126 43L102 51" strokeWidth="5"/>
                <path d="M89 32L95 39L102 32" fill="none" stroke="#b83423" strokeWidth="3"/>
              </g>
            </g>
          </svg>
          <span className="guard-label">the penny road sigma</span>
        </div>
        <div className="speech">“I was sent by Eren, Klaid, Austen, Jake, Freddie and Sami to guard the prisoners.”</div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="page">
      <header className="masthead">
        <span className="house">PENNY ROAD<br/>SIGMAS.</span>
        <span className="domain">frostflight.com</span>
        <div className="time-block"><span>UK TIME</span><Clock /></div>
      </header>
      <section className="intro" aria-labelledby="title">
        <div className="intro-title"><h1 id="title">The opp list<span>.</span></h1><div className="subheading"><span className="live-dot" /> LIVE RANKINGS / TOP 5</div></div>
        <p className="note">couldn’t be asked to buy a new domain, so we’re just repurposing this one.</p>
      </section>
      <section className="dungeon" aria-label="Top five opps">
        <div className="dungeon-inner">
          <Torch side="left"/><Torch side="right"/>
          <div className="embers" aria-hidden="true">{Array.from({length: 10}, (_, i) => <i key={i} className={`ember ember-${i}`} />)}</div>
          <ol className="cells">
            {rankings.map((entry, index) => (
              <li className="cell" key={index}>
                <div className="cage">
                  <div className="cage-back"/>
                  <span className="cage-no">{String(index + 1).padStart(2, '0')}</span>
                  <span className={`movement ${entry.movement}`} aria-label={`Moved ${entry.movement}`}><svg viewBox="0 0 32 32" aria-hidden="true"><path d={entry.movement === 'up' ? 'M16 27V5M6 15 16 5l10 10' : 'M16 5v22M6 17l10 10 10-10'} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
                  <div className="cage-bars" aria-hidden="true"/><div className="crossbar crossbar-top"/><div className="crossbar crossbar-bottom"/>
                  <div className="lock" aria-hidden="true"><span/></div>
                </div>
                <div className="plaque">
                  <div className="rank-name" aria-label={entry.name ? undefined : 'Name blank'}>{entry.name}</div>
                  <div className="rank-reason" aria-label={entry.reason ? undefined : 'Reason blank'}>{entry.reason}</div>
                </div>
              </li>
            ))}
          </ol>
          <Guard />
        </div>
        <footer className="dungeon-footer"><span>LAST UPDATED: <time className="last-updated">{LAST_UPDATED || '8th december (pre christmas ball)'}</time></span><span>PENNY ROAD SIGMAS</span></footer>
      </section>
    </main>
  );
}
