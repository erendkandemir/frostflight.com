'use client';

import { useEffect, useState } from 'react';
import { rankings, cleaners, LAST_UPDATED } from './rankings';
import type { Character } from './rankings';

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

type FigureProps = {
  x: number; scale: number; skin: string; hair: string; outfit: string;
  style: 'ski' | 'long' | 'short' | 'silver'; variant?: number;
};

function Figure({ x, scale, skin, hair, outfit, style, variant = 0 }: FigureProps) {
  const skiing = style === 'ski';
  const dress = style === 'silver';
  const longHair = style === 'long' || dress;
  const dark = '#291c1a';
  return <g transform={`translate(${x} ${143 - 126 * scale}) scale(${scale})`}>
    <ellipse cx="40" cy="120" rx="29" ry="5" fill="#1d100d" opacity=".45"/>
    <g className={`prisoner-idle idle-${variant % 3}`} stroke={dark} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {longHair && <path d={dress ? 'M22 29Q17 10 40 8Q63 8 60 30L65 48Q49 53 17 48Z' : 'M22 29Q15 10 40 8Q64 8 61 32L66 64Q44 70 14 63Z'} fill={hair}/>}
      <g className="prisoner-feet">
        <path d="M27 83L27 111L19 115Q16 121 37 119L39 88M49 83L51 111L61 115Q64 121 45 119L42 88" fill={dress ? skin : skiing ? '#263f57' : '#374044'}/>
        <path d="M18 116Q28 112 37 116L37 121H17ZM46 116Q56 113 63 117L64 121H46Z" fill={dress ? '#d4dce8' : '#262529'}/>
      </g>
      <path d="M27 48Q16 49 12 68L10 83L18 86L25 69M53 49Q64 49 68 68L71 83L63 86L55 69" fill={dress ? skin : outfit}/>
      <circle cx="14" cy="85" r="4.3" fill={skiing ? '#1f292e' : skin}/><circle cx="67" cy="85" r="4.3" fill={skiing ? '#1f292e' : skin}/>
      {dress ? <><path d="M27 47L34 45L40 51L46 45L53 47L49 65L65 108Q41 117 15 108L31 65Z" fill="#c5cbd6"/><path d="M35 57L24 103M45 61L54 106M41 65L40 109" stroke="#edf0f5" strokeWidth="3"/><path d="M31 66L49 66" stroke="#798397"/></> : <><path d="M27 47Q40 42 53 47L58 85Q40 94 22 85Z" fill={outfit}/>{skiing ? <><path d="M40 48V87M24 69L34 68M46 68L56 69" fill="none"/><path d="M27 51L34 56L40 49L46 56L53 51" stroke="#f4e7cb" fill="none"/></> : <path d="M34 47Q40 53 46 47" fill="none"/>}</>}
      <rect x="35" y="37" width="10" height="12" rx="3" fill={skin}/>
      <g className="prisoner-head">
        <circle cx="40" cy="27" r="19" fill={skin}/>
        {skiing ? <><path d="M19 25Q18 5 40 4Q62 5 62 25L55 26L52 19H27L24 26Z" fill={outfit}/><path d="M20 23Q40 18 60 23L58 34Q40 39 22 34Z" fill="#244354"/><path d="M25 25L33 23L29 32M39 23L46 23L41 33" stroke="#9bd8e8" strokeWidth="2"/></> : <><path d={longHair ? 'M20 29Q13 11 29 8Q44 1 57 12Q65 21 58 42L52 34L53 20Q40 21 32 13Q29 24 20 29Z' : 'M21 25Q15 14 25 9Q39 1 54 9Q66 12 59 26L52 18L44 19L37 13L30 21Z'} fill={hair}/><g className="prisoner-eyes" fill={dark} stroke="none"><ellipse cx="34" cy="28" rx="1.8" ry="2.2"/><ellipse cx="46" cy="28" rx="1.8" ry="2.2"/></g></>}
        <path d="M36 38Q40 41 45 37" fill="none" strokeWidth="1.5"/>
        {dress && <><path d="M29 32L31 34M51 32L49 34" stroke="#a78278" strokeWidth="1"/><circle cx="21" cy="36" r="2.5" fill="#f8f6ec"/><circle cx="59" cy="36" r="2.5" fill="#f8f6ec"/></>}
      </g>
      {skiing && <g className="ski-gear"><path d="M9 83L5 119M71 83L75 119" fill="none" stroke="#d8c0a2" strokeWidth="2"/><path d="M2 117H10M70 117H79" fill="none" stroke="#d8c0a2"/><path d="M6 123Q15 125 27 121L70 116Q77 115 80 118Q78 124 70 125L22 130Q9 131 6 123Z" fill={variant === 1 ? '#b6dce1' : '#e9b563'}/><path d="M8 128L67 123" stroke="#fff0cb" strokeWidth="1.5"/></g>}
    </g>
  </g>;
}

function Prisoners({ kind }: { kind: Character }) {
  const light = '#f0c6a7';
  const darkHair = '#292123';
  const brownHair = '#65402d';
  let figures: FigureProps[];
  switch (kind) {
    case 'skiers': figures = [
      { x: 4, scale: .75, skin: light, hair: brownHair, outfit: '#5799a7', style: 'ski', variant: 0 },
      { x: 71, scale: .82, skin: '#d7a17b', hair: darkHair, outfit: '#c96049', style: 'ski', variant: 1 },
      { x: 139, scale: .75, skin: light, hair: darkHair, outfit: '#b4a343', style: 'ski', variant: 2 },
    ]; break;
    case 'dark-haired-duo': figures = [
      { x: 18, scale: 1.04, skin: '#f0be9e', hair: darkHair, outfit: '#b5a7cf', style: 'long', variant: 0 },
      { x: 100, scale: 1.07, skin: '#efc4a0', hair: '#342622', outfit: '#599a85', style: 'long', variant: 1 },
    ]; break;
    case 'brunette-duo': figures = [
      { x: 18, scale: 1.05, skin: '#f0c6a7', hair: '#684232', outfit: '#d58b84', style: 'long', variant: 1 },
      { x: 100, scale: 1.04, skin: '#f2d2b9', hair: '#855039', outfit: '#7097c6', style: 'long', variant: 2 },
    ]; break;
    case 'brunette-man': figures = [{ x: 53, scale: 1.2, skin: '#efc6a7', hair: brownHair, outfit: '#839c8a', style: 'short', variant: 0 }]; break;
    case 'silver-dress': figures = [{ x: 53, scale: 1.2, skin: '#f0c9b5', hair: '#987e70', outfit: '#d0d5de', style: 'silver', variant: 2 }]; break;
  }
  return <svg className="prisoners" viewBox="0 -13 200 165" aria-hidden="true">
    {figures.map((figure, i) => <Figure key={i} {...figure}/>)}
  </svg>;
}

function Toilet() {
  return <svg className="fixture toilet" viewBox="0 0 130 150" aria-hidden="true">
    <g stroke="#517e84" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="65" cy="137" rx="47" ry="8" fill="#3e7d49" opacity=".27" stroke="none"/>
      <rect x="20" y="22" width="53" height="61" rx="7" fill="#f8ffff"/>
      <path d="M16 20Q43 14 77 20L76 30H17Z" fill="#fff"/>
      <path d="M52 42H64" stroke="#91b9c1" strokeWidth="5"/>
      <path d="M54 92Q60 116 48 128H85Q74 115 91 103L99 92Z" fill="#e8f6f7"/>
      <path d="M39 75Q73 64 113 76Q117 101 96 111Q68 120 47 105Z" fill="#fff"/>
      <ellipse cx="77" cy="80" rx="36" ry="12" fill="#fff"/>
      <ellipse cx="77" cy="80" rx="25" ry="7" fill="#c3e7ec"/>
      <path d="M49 91Q74 104 101 91" stroke="#c3dce0" fill="none"/>
    </g><g className="fixture-shine" fill="#fff" stroke="#7fb8c2" strokeWidth=".9"><path d="M99 28L103 40L115 44L103 48L99 60L95 48L83 44L95 40Z"/><path d="M116 11L118 18L125 20L118 22L116 29L114 22L107 20L114 18Z"/></g>
  </svg>;
}
function Bathtub() {
  return <svg className="fixture bathtub" viewBox="0 0 240 150" aria-hidden="true">
    <ellipse cx="119" cy="137" rx="106" ry="8" fill="#3e7d49" opacity=".27"/>
    <g stroke="#517e84" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M51 110L45 132H35L41 110M189 110L196 132H206L200 110" fill="#dfebea"/>
      <path d="M13 71Q23 123 56 124H181Q216 123 228 71Z" fill="#f6ffff"/>
      <path d="M39 91Q54 112 79 112H173Q191 112 203 95" fill="none" stroke="#d0e6e7" strokeWidth="5"/>
      <ellipse cx="120" cy="71" rx="108" ry="21" fill="#fff"/>
      <ellipse cx="120" cy="71" rx="92" ry="13" fill="#c8eef1"/>
      <path d="M182 60V31Q182 17 195 17Q208 17 208 32V37H199V32Q199 26 195 26Q191 26 191 33V60" fill="#b8d3d7"/>
      <path d="M178 52H195" stroke="#dff4f5" strokeWidth="4"/>
    </g><g className="fixture-shine shine-two" fill="#fff" stroke="#7fb8c2" strokeWidth=".9"><path d="M44 16L48 29L61 33L48 37L44 50L40 37L27 33L40 29Z"/><path d="M72 6L74 13L81 15L74 17L72 24L70 17L63 15L70 13Z"/></g>
  </svg>;
}

function Heaven() {
  return <section className="heaven" aria-labelledby="heaven-title">
    <div className="heaven-sky" aria-hidden="true"><div className="sun"/><i className="cloud cloud-one"/><i className="cloud cloud-two"/><i className="cloud cloud-three"/></div>
    <div className="heaven-heading"><span className="heaven-kicker">PENNY ROAD SIGMAS</span><h2 id="heaven-title">Cleaning heaven.</h2><p>Due to come and clean the house</p></div>
    <div className="meadow">
      <div className="hill hill-one"/><div className="hill hill-two"/>
      <div className="fixture-field fixture-left"><Bathtub/><Toilet/></div>
      <div className="fixture-field fixture-right"><Toilet/><Bathtub/></div>
      <div className="cleaning-register">
        <div className="register-head"><span>NAME</span><span>DATE DUE</span></div>
        <ul className="cleaner-list">{cleaners.map((person, i) => <li key={i}><span className="cleaner-name" aria-label={person.name || 'Name blank'}>{person.name}</span><span className="cleaner-date" aria-label={person.date || 'Date blank'}>{person.date}</span></li>)}</ul>
      </div>
      <div className="grass-decoration" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i}/>)}</div>
    </div>
  </section>;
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
        <div className="intro-title"><h1 id="title"><span className="headline-house">Penny Road Sigmas</span><span className="headline-opp">Top 5 Opps<span>.</span></span></h1><div className="subheading"><span className="live-dot" /> LIVE RANKINGS</div></div>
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
                  <Prisoners kind={entry.character}/><div className="cage-bars" aria-hidden="true"/><div className="crossbar crossbar-top"/><div className="crossbar crossbar-bottom"/>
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
        <footer className="dungeon-footer"><span>LAST UPDATED: <time className="last-updated">{LAST_UPDATED || '–– / –– / ––––'}</time></span><span>PENNY ROAD SIGMAS</span></footer>
      </section>
      <Heaven/>
    </main>
  );
}
