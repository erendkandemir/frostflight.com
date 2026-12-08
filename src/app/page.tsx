'use client';

import { useEffect, useState } from 'react';
import { rankings, cleaners, LAST_UPDATED, sigmaMonths } from './rankings';
import type { Character, SigmaMonth } from './rankings';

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
                <path d="M69 52L91 58L83 68L70 63ZM121 52L100 58L108 68L120 63" fill="#ffe8a2" strokeWidth="3"/>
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
      { x: 18, scale: 1.04, skin: '#f0c6ac', hair: darkHair, outfit: '#b5a7cf', style: 'long', variant: 0 },
      { x: 100, scale: 1.07, skin: '#bd885e', hair: '#342622', outfit: '#599a85', style: 'long', variant: 1 },
    ]; break;
    case 'brunette-duo': figures = [
      { x: 18, scale: 1.05, skin: '#f0c6a7', hair: '#684232', outfit: '#d58b84', style: 'long', variant: 1 },
      { x: 100, scale: 1.04, skin: '#f2d2b9', hair: '#855039', outfit: '#7097c6', style: 'long', variant: 2 },
    ]; break;
    case 'brunette-man': figures = [{ x: 53, scale: 1.2, skin: '#efc6a7', hair: brownHair, outfit: '#839c8a', style: 'short', variant: 0 }]; break;
    case 'silver-dress': figures = [{ x: 53, scale: 1.2, skin: '#f0c9b5', hair: '#987e70', outfit: '#d0d5de', style: 'silver', variant: 2 }]; break;
  }
  return <svg className="prisoners" viewBox="0 -13 200 165" aria-hidden="true">
    {figures.map((figure, i) => <Figure key={i} {...figure}/>) }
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

function PosterScene({ theme }: { theme: SigmaMonth['theme'] }) {
  if (theme === 'pending') return (
    <svg className="drop-art" viewBox="0 0 600 490" role="img" aria-label="An illustrated question mark, storm and sealed hourglass">
      <defs>
        <pattern id="hazard-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#e8e3c8" strokeWidth=".7" opacity=".28"/></pattern>
        <pattern id="hazard-dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#171911" opacity=".48"/></pattern>
      </defs>
      <rect width="600" height="490" fill="#171911"/>
      <rect width="600" height="490" fill="url(#hazard-grid)"/>
      <g className="drop-orbit" fill="none" stroke="#e8e3c8" strokeWidth="1.1" opacity=".7">
        <ellipse cx="300" cy="240" rx="234" ry="183" transform="rotate(-24 300 240)" strokeDasharray="3 8"/>
        <ellipse cx="300" cy="240" rx="234" ry="183" transform="rotate(24 300 240)" strokeDasharray="3 8"/>
        <circle cx="300" cy="240" r="207"/>
      </g>
      <g className="drop-bolt" fill="#ffde42" stroke="#171911" strokeWidth="3" strokeLinejoin="round"><path d="M116 31L46 170H106L67 263L185 124H116L169 31Z"/><path d="M486 208L429 312H477L441 424L559 293H509L557 208Z"/></g>
      <g className="drop-float" transform="translate(0 0)">
        <path d="M188 114Q219 58 294 57Q408 58 415 157Q419 214 351 256L330 278V308H241V272Q241 230 287 195Q328 165 323 144Q317 123 291 127Q261 129 260 170H168Q168 139 188 114Z" fill="#ffde42" stroke="#10120d" strokeWidth="10" strokeLinejoin="round"/>
        <path d="M188 114Q219 58 294 57Q408 58 415 157Q419 214 351 256L330 278V308H241V272Q241 230 287 195Q328 165 323 144Q317 123 291 127Q261 129 260 170H168Q168 139 188 114Z" fill="url(#hazard-dots)"/>
        <rect x="238" y="326" width="95" height="87" fill="#ffde42" stroke="#10120d" strokeWidth="9" transform="rotate(-5 285 370)"/>
      </g>
      <g transform="translate(435 47) rotate(14 44 65)"><rect width="88" height="130" rx="4" fill="#e8e3c8" stroke="#171911" strokeWidth="4"/><path d="M18 18H70M18 111H70M23 20V39L44 64L65 39V20M23 110V91L44 66L65 91V110" fill="none" stroke="#171911" strokeWidth="4" strokeLinecap="round"/><path d="M28 104L44 84L60 104Z" fill="#171911"/><path className="drop-sand" d="M44 62V86" stroke="#171911" strokeDasharray="2 4" strokeWidth="3"/></g>
      <path d="M16 450H584" stroke="#ffde42" strokeWidth="2" strokeDasharray="26 9"/>
    </svg>
  );
  if (theme === 'dino') return (
    <svg className="drop-art" viewBox="0 0 600 490" role="img" aria-label="Vintage screen-printed dinosaur wearing sunglasses">
      <defs>
        <linearGradient id="rex-skin" x1="0" y1="0" x2=".7" y2="1"><stop stopColor="#a7b37b"/><stop offset=".55" stopColor="#576347"/><stop offset="1" stopColor="#293627"/></linearGradient>
        <pattern id="rex-scales" width="13" height="12" patternUnits="userSpaceOnUse"><path d="M0 1Q6 8 13 1M-6 7Q0 14 6 7M6 7Q12 14 18 7" fill="none" stroke="#1e2b20" strokeWidth=".9" opacity=".7"/></pattern>
        <pattern id="rex-print" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#252b20" opacity=".45"/></pattern>
      </defs>
      <rect width="600" height="490" fill="#b6bb98"/>
      <circle cx="304" cy="231" r="200" fill="#dfdbb9" stroke="#26372d" strokeWidth="2"/>
      <circle cx="304" cy="231" r="184" fill="url(#rex-print)"/>
      <path d="M0 393L102 315 137 365 221 296 296 368 407 295 505 355 600 293V490H0Z" fill="#718063"/>
      <g className="drop-rex" stroke="#20291d" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M178 350Q69 365 17 287Q96 323 155 259Q184 209 266 206Q283 162 303 111Q340 56 430 62L544 88Q566 96 562 124L542 157L461 175L406 168Q386 193 359 209Q380 249 348 288L310 315L313 387L361 419L359 434H281L267 417L264 347L231 336L215 398L256 428L253 442H170L156 426L163 358Z" fill="url(#rex-skin)"/>
        <path d="M178 350Q69 365 17 287Q96 323 155 259Q184 209 266 206Q283 162 303 111Q340 56 430 62L544 88Q566 96 562 124L542 157L461 175L406 168Q386 193 359 209Q380 249 348 288L310 315L313 387L361 419L359 434H281L267 417L264 347L231 336L215 398L256 428L253 442H170L156 426L163 358Z" fill="url(#rex-scales)" stroke="none"/>
        <path d="M177 324Q190 274 254 254Q280 247 297 218L360 209Q346 252 315 287L286 305L269 342Q215 359 177 324Z" fill="#c6c494" opacity=".83"/>
        <path d="M300 152Q329 133 370 143L419 137L552 119L535 155Q487 178 426 167L391 172Q348 188 322 176Z" fill="#20291d"/>
        <path d="M391 150L403 169L414 149L426 164L438 146L448 160L461 145L470 157L485 143L494 154L506 140L514 150L530 137" fill="#f0e8c8" strokeWidth="2"/>
        <path d="M387 172Q429 182 477 174L542 154Q515 187 463 193Q418 195 390 185Z" fill="#87916b"/>
        <path d="M304 250Q337 247 359 269L389 271L399 283L368 285L342 281L312 271" fill="#708259"/>
        <path d="M388 272L405 266L399 281M389 280L405 281L398 290" fill="#ded6a8" strokeWidth="2"/>
        <path d="M193 405L216 400M169 424L188 420M282 415L303 410M330 429L340 419M243 324Q224 294 239 276M274 315Q308 292 314 260" fill="none" strokeWidth="2.5"/>
        <path d="M314 100Q343 90 367 104M445 91Q483 85 519 104M330 123L345 114M535 108L546 107" fill="none" stroke="#d6dab0" strokeWidth="3"/>
        <g className="drop-shades"><path d="M322 111L407 105L403 145Q376 155 347 141L335 121L322 122Z" fill="#111714"/><path d="M407 110L514 102L509 140Q478 151 451 137L438 115L407 120Z" fill="#111714"/><path d="M350 120L377 113M454 117L480 109" stroke="#dbe9c9" strokeWidth="4"/><path d="M405 114L438 111" strokeWidth="6"/></g>
        <g fill="#f2d779" strokeWidth="2.5"><path d="M353 200Q389 204 405 189L414 198Q383 220 348 213Z"/><path d="M386 207L398 231L385 249L369 236L375 213Z"/></g>
      </g>
      <g fill="#27382a"><path d="M68 59L74 77L94 80L77 90L79 109L64 97L47 105L53 86L39 73L59 75Z"/><path d="M508 339L514 357L534 360L517 370L519 389L504 377L487 385L493 366L479 353L499 355Z"/></g>
      <path d="M16 16H584V474H16Z" fill="none" stroke="#26372d" strokeWidth="2"/>
    </svg>
  );
  if (theme === 'celebrity') return (
    <svg className="drop-art" viewBox="0 0 600 490" role="img" aria-label="A fictional fashion icon, paparazzi cameras and lightning in a red tabloid-print collage">
      <defs>
        <pattern id="tabloid-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#e43335" opacity=".53"/></pattern>
        <linearGradient id="tabloid-coat" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d3d1c6"/><stop offset="1" stopColor="#494944"/></linearGradient>
      </defs>
      <rect width="600" height="490" fill="#f2eada"/>
      <path d="M0 0H600V490H0Z" fill="url(#tabloid-dots)"/>
      <path d="M21 53L580 6 539 445 48 480Z" fill="#a92029"/>
      <g fill="#f5eeda" className="drop-flash"><path d="M41 58L112 112 129 34 153 128 222 88 168 160 237 190 147 186 143 270 112 196 34 230 89 166Z"/><path d="M498 101L524 169 595 136 550 199 600 239 537 223 513 295 498 228 429 240 480 196 437 145 491 166Z"/></g>
      <g className="drop-icon-person" stroke="#171715" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M133 490L163 339Q171 306 228 287L260 269 350 268 386 288Q446 306 457 349L500 490Z" fill="url(#tabloid-coat)"/>
        <path d="M255 282L304 321L357 282L372 490H239Z" fill="#eeeadc"/>
        <path d="M227 286L188 342L234 364L207 399L249 490H164L177 352M363 282L410 344L370 365L399 406L357 490H472L440 345" fill="#222221"/>
        <path d="M285 319L305 326L324 319L330 350L305 360L280 350Z" fill="#9c1923"/><path d="M300 356L290 490H322L311 356Z" fill="#9c1923"/>
        <path d="M268 237L263 280L304 313L348 278L340 236Z" fill="#9a8c7c"/>
        <path d="M230 129Q240 66 304 65Q380 63 388 148L379 212Q362 266 306 271Q251 267 233 213Z" fill="#c8b9a5"/>
        <path d="M233 174Q199 166 212 198Q219 215 239 217M382 174Q414 166 400 198Q393 215 375 217" fill="#c8b9a5"/>
        <path d="M222 147Q209 88 258 57Q301 23 343 51Q397 48 399 109L387 158 372 144 365 100Q335 126 277 108L246 148Z" fill="#242421"/>
        <path d="M250 97Q283 62 329 70M263 104Q310 81 352 86M347 61Q379 71 384 104" fill="none" stroke="#73716b" strokeWidth="3"/>
        <path d="M221 157L292 152 304 163 316 151 391 156 380 193Q354 209 323 187L309 171 300 171 286 189Q252 206 233 187Z" fill="#141414"/>
        <path d="M245 164L270 160M329 164L356 159" stroke="#f9f4e7" strokeWidth="4"/>
        <path d="M304 179L295 214L311 219M279 237Q306 248 330 232" fill="none" strokeWidth="3"/>
        <path d="M274 235Q300 231 330 232" stroke="#44413b" fill="none" strokeWidth="2"/>
      </g>
      <g className="drop-camera" transform="translate(23 290) rotate(-12 68 52)" stroke="#101010" strokeWidth="4"><rect x="0" y="14" width="136" height="89" fill="#252525"/><rect x="17" y="0" width="52" height="21" fill="#d1cbbb"/><circle cx="72" cy="59" r="35" fill="#98988c"/><circle cx="72" cy="59" r="23" fill="#202625"/><circle cx="64" cy="50" r="8" fill="#faf5e3"/><rect x="100" y="26" width="24" height="14" fill="#f7eedd"/></g>
      <g transform="translate(448 319) rotate(12 62 53)" stroke="#101010" strokeWidth="4"><rect x="0" y="14" width="120" height="81" fill="#252525"/><rect x="12" y="0" width="50" height="19" fill="#d1cbbb"/><circle cx="66" cy="55" r="32" fill="#98988c"/><circle cx="66" cy="55" r="21" fill="#202625"/><circle cx="59" cy="48" r="8" fill="#faf5e3"/></g>
    </svg>
  );
  if (theme === 'lightning') return <svg className="drop-art" viewBox="0 0 600 490" role="img" aria-label="Electric storm graphic"><rect width="600" height="490" fill="#172c45"/><circle cx="300" cy="245" r="190" fill="#a1d1fa"/><g className="drop-bolt" fill="#f2fbff" stroke="#16213a" strokeWidth="6"><path d="M340 28L150 264H276L211 462L461 194H325L410 28Z"/></g></svg>;
  return (
    <svg className="drop-art" viewBox="0 0 600 490" role="img" aria-label="A vintage surf graphic with palm trees, waves, a duck in sunglasses and a giant setting sun">
      <defs>
        <pattern id="surf-dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="#162e70" opacity=".45"/></pattern>
      </defs>
      <rect width="600" height="490" fill="#e3e9c9"/>
      <circle cx="323" cy="210" r="177" fill="#ffb545" stroke="#173e79" strokeWidth="3"/>
      <path d="M152 185H494M149 208H500M153 233H495M166 258H481M179 282H464M196 305H448M218 328H425" stroke="#e3e9c9" strokeWidth="7"/>
      <g className="drop-waves"><path d="M0 317Q62 283 126 317T252 317T378 317T504 317T630 317V490H0Z" fill="#2355b3"/><path d="M0 365Q65 326 130 365T260 365T390 365T520 365T650 365V490H0Z" fill="#163b80"/><path d="M0 415Q65 378 130 415T260 415T390 415T520 415T650 415V490H0Z" fill="#1a2860"/><path d="M0 345Q65 305 130 345T260 345T390 345T520 345T650 345M0 395Q65 355 130 395T260 395T390 395T520 395T650 395" fill="none" stroke="#e3e9c9" strokeWidth="4"/></g>
      <g className="drop-palms" fill="#1d5237" stroke="#173728" strokeWidth="3"><path d="M107 428Q72 275 128 129L145 135Q104 282 137 428Z" fill="#847b43"/><path d="M137 139Q56 70 5 158Q62 131 132 154Q38 150 19 232Q74 184 138 164Q110 228 143 269Q146 197 155 161Q200 184 236 242Q231 167 160 145Q240 114 280 140Q227 73 155 130Q144 66 90 30Q114 87 137 139Z"/>
      <path d="M490 372Q521 251 497 167L511 161Q546 259 520 380Z" fill="#847b43"/><path d="M504 172Q443 123 403 171Q454 162 499 184Q432 187 418 239Q461 204 504 194Q494 245 519 260Q515 216 518 192Q553 202 591 238Q581 184 520 179Q568 150 594 161Q558 112 516 166Q514 120 471 92Q486 143 504 172Z"/></g>
      <g className="drop-duck" stroke="#222e43" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round"><ellipse cx="315" cy="383" rx="142" ry="58" fill="#edc944"/><path d="M178 366Q146 338 174 300Q197 320 227 335L270 333Q265 272 296 245Q330 217 370 242Q410 264 406 312L432 354Q459 398 393 421Q312 450 237 417Q187 403 178 366Z" fill="#f8da52"/><path d="M386 302Q412 286 449 297L472 313Q455 330 418 325L391 319Z" fill="#e77a35"/><path d="M289 271L349 268L354 278L407 272L404 301Q380 314 361 293L353 285 346 293Q319 310 298 295Z" fill="#182b48"/><path d="M306 279L326 275M369 281L389 276" stroke="#dceccc" strokeWidth="3.5"/><path d="M229 351Q270 393 333 373Q311 420 256 404Q229 390 229 351Z" fill="#e6b43f"/><path d="M261 375Q275 388 291 389M276 371Q291 384 306 383" fill="none" strokeWidth="2"/></g>
      <rect width="600" height="490" fill="url(#surf-dots)" opacity=".35" pointerEvents="none"/>
      <path d="M13 13H587V477H13Z" fill="none" stroke="#173e79" strokeWidth="2"/>
    </svg>
  );
}

function MonthPoster({ entry, latest }: { entry: SigmaMonth; latest: boolean }) {
  const pending = entry.sigma.trim().toLowerCase() === 'pending';
  const id = `${entry.month.toLowerCase()}-${entry.year}-title`;
  return (
    <article className={`month-card month-${entry.theme}`} aria-labelledby={id}>
      <div className="drop-header"><span>PENNY ROAD SIGMAS</span><span>{entry.year} / {entry.month.slice(0, 3).toUpperCase()}</span>{latest && <span className="drop-latest">LATEST</span>}</div>
      <h3 className="drop-month" id={id}>{entry.month}<span aria-hidden="true">.</span></h3>
      <div className="drop-grid">
        <div className="drop-graphic"><PosterScene theme={entry.theme}/></div>
        <div className="drop-info">
          <div className="drop-winner drop-panel">
            <span className="drop-label">Sigma of the month</span>
            <div className={`drop-name${pending ? ' is-pending' : ''}`} aria-label={entry.sigma || 'Name blank'}>{entry.sigma}</div>
          </div>
          <div className="drop-reason drop-panel">
            <span className="drop-label">Reason why</span>
            <div className="drop-description" aria-label={entry.reason || 'Reason blank'}>{entry.reason}</div>
          </div>
          <div className="drop-mention drop-panel">
            <span className="drop-label">Honourable mention</span>
            <div className="drop-small" aria-label={entry.honourableMention || 'Honourable mention blank'}>{entry.honourableMention}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

function SigmaArchive() {
  return (
    <section className="sigma-archive" aria-labelledby="sigma-archive-title">
      <header className="archive-intro">
        <div className="archive-wordmark">PENNY ROAD SIGMAS</div>
        <h2 id="sigma-archive-title">SIGMA OF<br/>THE MONTH<span>.</span></h2>
        <div className="archive-season">MONTHLY ARCHIVE</div>
      </header>
      <div className="archive-stack">
        {sigmaMonths.map((entry, index) => <MonthPoster key={`${entry.month}-${entry.year}`} entry={entry} latest={index === 0}/>)}
      </div>
    </section>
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
      <SigmaArchive/>
    </main>
  );
}
