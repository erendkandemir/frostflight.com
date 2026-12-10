'use client';

import { useEffect, useState } from 'react';
import { rankings, cleaners, LAST_UPDATED, sigmaMonths } from './rankings';
import type { SigmaMonth } from './rankings';

function Clock() {
  const [time, setTime] = useState('--:--:--');
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <time id="uk-clock">{time}</time>;
}

// Motion is optional; the entire page remains readable without it.
function startMotion() {
  const root = document.getElementById('frostflight');
  if (!root) return;
  const button = root.querySelector<HTMLButtonElement>('.motion-toggle');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;
  const sync = () => {
    root.classList.toggle('motion-off', paused);
    if (button) {
      button.setAttribute('aria-pressed', String(paused));
      button.textContent = paused ? 'Motion off' : 'Motion on';
    }
  };
  const toggle = () => { paused = !paused; sync(); };
  const change = () => { paused = preference.matches; sync(); };
  sync(); button?.addEventListener('click', toggle);
  preference.addEventListener('change', change);
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer?.unobserve(entry.target);
      }
    });
  }, { threshold: .08 }) : undefined;
  root.querySelectorAll('[data-reveal]').forEach(el => observer?.observe(el));
  return () => {
    observer?.disconnect(); button?.removeEventListener('click', toggle);
    preference.removeEventListener('change', change);
  };
}

// Original marker-tag lettering, drawn with irregular strokes rather than a web font.
function OppTag() {
  return <svg className="opp-tag" viewBox="0 0 750 139" aria-hidden="true">
    <g transform="translate(9 13) skewX(-12)" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
      {/* TOP */}
      <path d="M8 15L75 8M44 13L37 86L40 94"/>
      <path d="M104 15Q83 23 81 50L81 73Q83 95 108 93Q133 90 144 67L149 34Q149 13 128 12Z"/>
      <path d="M167 93L171 14Q216 0 225 23Q233 43 215 52L175 59M167 91L161 97"/>
      {/* 5 */}
      <path d="M328 10L274 15L270 50Q312 27 322 57Q331 81 298 93Q271 102 255 86" strokeWidth="18"/>
      {/* OPPS */}
      <path d="M389 14Q367 20 364 49L366 76Q368 94 391 91Q418 85 428 61L429 30Q425 10 406 12Z"/>
      <path d="M448 93L449 14Q486 2 503 21Q518 42 498 51L452 58"/>
      <path d="M525 92L527 12Q561 0 580 19Q594 38 573 49L530 58"/>
      <path d="M656 15Q628 1 610 21Q593 37 617 47L640 55Q661 70 641 86Q617 105 591 87"/>
    </g>
    <g fill="none" stroke="#eb3c29" strokeLinecap="round" strokeLinejoin="round">
      <path className="tag-underline" d="M44 125Q222 98 373 114T685 105" strokeWidth="7"/>
      <path d="M516 130Q603 116 656 122" strokeWidth="3.7"/>
      <path className="tag-spark" d="M706 6L704 29M724 14L714 35M735 37L720 43" strokeWidth="5"/>
    </g>
    <circle cx="24" cy="116" r="2.4" fill="#eb3c29"/><circle cx="698" cy="101" r="2.7" fill="#eb3c29"/>
  </svg>;
}

function Star({ x, y, size = 1, color = '#fff3db' }: { x: number; y: number; size?: number; color?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}><path d="M0-27 7-8 27 0 7 8 0 27-7 8-27 0-7-8Z" fill={color} stroke="#22221e" strokeWidth="3" strokeLinejoin="round"/></g>;
}

function CleanupArt() {
  return <svg viewBox="0 0 550 400" className="cleanup-art" role="img" aria-label="Cartoon sparkling toilet and spray bottle wearing sneakers">
    <defs><pattern id="clean-dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#244b42" opacity=".25"/></pattern></defs>
    <path d="M26 203Q16 79 173 53Q337 0 488 105Q535 155 525 270Q498 365 305 373Q120 380 44 313Z" fill="#c7eddb" stroke="#1c3028" strokeWidth="4"/><path d="M42 219Q38 89 176 70Q345 19 475 117Q519 171 508 263Q480 350 303 355Q120 365 58 303Z" fill="url(#clean-dots)"/>
    <ellipse cx="275" cy="333" rx="192" ry="18" fill="#204d3c" opacity=".19"/>
    <g className="clean-bounce" stroke="#1f302c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M108 165Q82 147 67 179L49 222Q40 238 57 247L75 241 94 203 123 196" fill="#dce8e7"/><path d="M49 222Q32 216 24 231L18 247Q23 265 40 258L58 247 64 237Z" fill="#f7f4e6"/>
      <path d="M213 263 194 310 212 321 239 272M146 269 133 308 153 320 175 279" fill="#81a69b"/>
      <path d="M130 301Q151 297 166 309L179 321Q176 337 156 338L110 338Q92 334 94 322Q98 311 130 301Z" fill="#f7f0db"/><path d="M190 303Q213 298 225 311L248 316Q260 327 247 339L197 339Q176 337 175 323Z" fill="#f7f0db"/>
      <path d="M99 327H174M181 327H250" stroke="#ff7755" strokeWidth="7"/>
      <rect x="97" y="85" width="126" height="147" rx="13" fill="#f3f1e2"/><path d="M106 98H214M111 107H206" stroke="#9ebfbc" strokeWidth="3"/>
      <path d="M90 82Q161 73 229 82L229 98H90Z" fill="#fffbed"/>
      <rect x="184" y="115" width="27" height="8" rx="4" fill="#85aaa9"/>
      <path d="M134 235Q142 263 124 283Q159 299 226 287L210 262 235 237Z" fill="#deebe6"/>
      <path d="M114 203Q173 180 290 198Q301 243 266 263Q211 288 157 258Z" fill="#f8f6e7"/>
      <ellipse cx="207" cy="203" rx="88" ry="22" fill="#fffff4"/><ellipse cx="207" cy="203" rx="63" ry="12" fill="#7fc2c4"/>
      <path d="M165 240Q211 259 266 232" stroke="#bdd8d1" fill="none"/>
      <path d="M139 147Q143 131 155 137Q169 143 161 157M179 146Q183 130 195 136Q206 142 200 157" fill="#242e27" stroke="none"/>
      <path d="M154 169Q174 183 192 168" strokeWidth="4" fill="none"/>
    </g>
    <g className="bottle-bounce" stroke="#1f302c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M353 265 348 309M403 265 418 307" strokeWidth="9"/><path d="M345 301Q327 297 315 316Q313 329 334 330L370 329 371 311ZM408 301Q425 297 439 308L453 318Q453 330 432 331L400 330 397 314Z" fill="#f7f0db"/>
      <path d="M344 127H411L423 175Q440 220 422 275Q380 294 333 274Q316 218 337 176Z" fill="#f7b84b"/>
      <path d="M353 152H405L414 173H342Z" fill="#faf2db" strokeWidth="3"/>
      <path d="M353 127V112H404V127Z" fill="#e96848"/><path d="M360 112V82L422 82 441 96 424 107 394 102 391 112Z" fill="#e96848"/><path d="M433 90 454 90 454 101 435 103Z" fill="#f6edd6"/>
      <path d="M341 192Q375 178 414 193L414 253Q376 263 340 251Z" fill="#fdf3d9"/>
      <circle cx="360" cy="214" r="5" fill="#202c26" stroke="none"/><circle cx="391" cy="214" r="5" fill="#202c26" stroke="none"/><path d="M361 231Q377 246 394 230" fill="none" strokeWidth="3"/>
      <path d="M423 194Q444 171 460 181L473 199 486 189Q501 183 506 198Q503 214 477 223Q455 225 427 214" fill="#e5e8db"/>
    </g>
    <g className="shine"><Star x={66} y={90} size={.72}/><Star x={299} y={112} size={1.1} color="#fff1a8"/><Star x={477} y={142} size={.7}/><Star x={270} y={293} size={.55}/></g>
  </svg>;
}

function MonthArt({ theme }: { theme: SigmaMonth['theme'] }) {
  if (theme === 'pending' || theme === 'lightning') return <svg viewBox="0 0 520 420" className="month-art" aria-hidden="true"><g stroke="#20221c" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M79 79 149 66 159 8 218 54 274 19 296 75 373 55 383 118 467 120 437 187 501 220 449 269 478 337 397 331 372 393 296 370 259 416 207 369 131 388 123 322 47 308 75 250 16 211 78 166 47 111Z" fill="#f8e8a1"/>
    <g className="hourglass-motion" transform="rotate(-12 260 209)"><path d="M167 77H352L338 108Q323 167 277 194Q265 203 277 217Q321 249 338 313L351 340H169L182 312Q198 251 243 217Q258 205 242 194Q198 164 182 108Z" fill="#d2eeeb"/><path d="M190 115Q258 133 330 115Q320 169 263 194Q203 170 190 115Z" fill="#ff744c"/><path d="M196 313Q232 272 258 255Q287 270 327 313Z" fill="#ff744c"/><path d="M260 201V258" stroke="#ff744c" strokeWidth="5" strokeDasharray="5 7"/><path d="M160 66H358V97H160ZM160 324H358V355H160Z" fill="#31533b"/><path d="M176 76H341M176 334H341" stroke="#79a56a" strokeWidth="5"/><path d="M209 136Q220 162 240 176M308 287 319 304" stroke="#f9f6e9" strokeWidth="8"/><path d="M118 151 93 176 119 176 91 211M418 237 442 218 417 218 438 184" fill="none" stroke="#273e32" strokeWidth="9"/></g>
    <Star x={120} y={295} color="#fffaf0"/><Star x={394} y={111} size={.9} color="#fffaf0"/>
  </g></svg>;
  if (theme === 'dino') return <svg viewBox="0 0 520 420" className="month-art" aria-hidden="true"><defs><pattern id="dino-halftone" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#1e3d30" opacity=".35"/></pattern></defs><circle cx="265" cy="205" r="175" fill="#e6be5c" stroke="#21271f" strokeWidth="5"/><circle cx="265" cy="205" r="159" fill="url(#dino-halftone)"/><g className="dino-motion" stroke="#20291e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M230 294Q152 322 56 276Q98 347 212 349L284 325Q310 311 314 284Z" fill="#69945a"/><path d="M155 280 192 260 216 273 240 246 264 259" fill="#d29a48"/>
    <path d="M218 255Q198 188 237 154Q249 92 309 78Q385 68 448 107Q467 126 450 160L393 174Q431 195 421 217Q385 238 323 216L296 275Q303 310 260 341L216 325Q199 291 218 255Z" fill="#69945a"/>
    <path d="M294 209Q322 207 349 216Q310 236 292 285Q276 312 254 320L235 296Z" fill="#d0c58a"/>
    <path d="M239 297Q224 323 206 347L162 349Q151 364 170 370H224L254 335M275 293Q297 316 301 340L345 347Q357 363 340 369L283 361 255 331" fill="#527c49"/>
    <path d="M295 230 336 245 351 230 362 237 346 261 310 254" fill="#69945a"/>
    <path d="M324 162Q367 153 447 158L430 180 379 190 331 182Z" fill="#242820"/><path d="M337 165 348 181 359 164M368 163 381 183 390 161M402 161 412 176 425 160" fill="#fff2c7" strokeWidth="2.5"/>
    <path d="M266 117 312 116 324 143 298 157 267 144ZM331 117 385 108 382 141 345 152 331 139Z" fill="#272b25"/><path d="M315 123 334 120M273 123 289 140M340 124 358 139" stroke="#f0ecd5" strokeWidth="4"/>
    <ellipse cx="430" cy="130" rx="5" ry="3" fill="#1c291e" stroke="none"/>
    <path d="M232 194 242 180M229 211 240 202M263 172 271 166M283 87 298 90M364 87 377 92M213 268 222 263M187 299 198 305M137 306 149 312M279 271 286 260" stroke="#385d3f" strokeWidth="4"/>
    <path d="M117 356 147 356M358 356 416 356" stroke="#21271f"/>
  </g><Star x={110} y={106} size={.9}/><Star x={456} y={260} size={.7}/></svg>;
  if (theme === 'celebrity') return <svg viewBox="0 0 520 420" className="month-art" aria-hidden="true"><g stroke="#271e23" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path d="M263 18 300 92 390 38 390 130 489 106 441 194 506 246 416 272 447 369 349 333 292 410 257 326 169 399 155 313 57 329 97 248 15 199 109 161 72 67 172 102 204 29Z" fill="#f5c66a"/>
    <g className="camera-motion"><path d="M116 234 61 250Q50 277 79 289L129 284M401 224 454 243Q475 268 446 283L399 274" fill="#f3e7d7"/>
    <path d="M134 117H211L231 88H329L349 117H396Q426 117 426 144V282Q425 309 397 309H134Q104 309 104 282V145Q104 117 134 117Z" fill="#59535e"/>
    <path d="M105 146H426V169H105ZM105 282H426V301H105Z" fill="#35343b"/><rect x="125" y="132" width="63" height="31" rx="4" fill="#e5d8bc"/><rect x="349" y="132" width="54" height="25" rx="4" fill="#f8e9a9"/>
    <circle cx="266" cy="224" r="83" fill="#ded8ca"/><circle cx="266" cy="224" r="65" fill="#282932"/><circle cx="266" cy="224" r="47" fill="#687c9c"/>
    <path d="M232 211Q266 181 298 211L281 240 254 241Z" fill="#b9d7dc" stroke="none"/><path d="M245 235Q266 252 287 235" fill="none" stroke="#22232b" strokeWidth="4"/><path d="M240 209H254M279 209H293" strokeWidth="6"/>
    <path d="M134 188V267M142 188V267M397 187V265M389 187V265" stroke="#89828a" strokeWidth="3"/><path d="M183 118V104H145V118" fill="#df6653"/>
    </g><g className="flash-stars"><Star x={405} y={78} size={1.35}/><Star x={89} y={84} size={.7}/><Star x={460} y={158} size={.52}/></g>
  </g></svg>;
  return <svg viewBox="0 0 520 420" className="month-art" aria-hidden="true"><circle cx="266" cy="201" r="174" fill="#eead66" stroke="#24332e" strokeWidth="5"/><path d="M93 234H437M105 257H425M120 280H409M141 303H388" stroke="#f8e6ba" strokeWidth="6"/><g stroke="#24332e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
    <g className="palm-motion"><path d="M121 326Q122 232 167 123L182 128Q150 239 155 326Z" fill="#a4754e"/><path d="M144 228 161 232M133 275 152 280" fill="none"/><path d="M175 136Q121 67 57 91Q104 103 141 145Q101 129 39 166Q94 157 144 165Q105 178 74 234Q123 197 162 179Q175 200 172 248Q210 206 195 170Q232 176 260 209Q246 156 207 150Q253 123 290 134Q239 93 184 129Z" fill="#4a8b63"/><path d="M177 141 99 109M173 154 81 165M184 157 229 144M184 165 196 206" stroke="#d1d69c" strokeWidth="3"/></g>
    <path d="M30 327Q100 293 181 323Q250 350 323 315Q410 278 495 321V371H30Z" fill="#6cb9b8"/><path className="waves-motion" d="M30 341Q100 311 181 342Q250 365 323 334Q410 300 495 340M30 365Q100 337 181 367Q250 391 323 361Q410 325 495 363" stroke="#ecf5dc" strokeWidth="6" fill="none"/>
    <g className="duck-motion"><path d="M191 324Q306 278 465 297Q452 325 410 338L235 354Q205 349 191 324Z" fill="#f7e3a8"/><path d="M236 332 409 313" stroke="#e87250" strokeWidth="8"/><path d="M273 247Q248 213 272 179Q292 148 329 155Q367 159 375 192L407 205Q425 214 400 231L367 238Q390 254 399 278Q405 309 366 319L293 324Q252 320 242 294Z" fill="#f6d356"/><path d="M369 194 408 204Q425 214 400 230L370 233Z" fill="#f18b44"/><path d="M288 266Q310 240 344 260Q359 279 332 293Q311 299 292 290" fill="#edb843"/><path d="M281 190 315 189 326 206 309 218 288 211ZM329 189 366 187 366 207 343 217 331 206Z" fill="#26342f"/><path d="M317 194H331M289 194 300 207M339 194 350 206" stroke="#f7f1df" strokeWidth="3"/></g>
  </g><Star x={436} y={99} size={.7}/></svg>;
}

function Movement({ direction }: { direction: 'up' | 'down' }) {
  return <span className={`movement ${direction}`} aria-label={`Moved ${direction}`}>
    <svg viewBox="0 0 40 44" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"><path d={direction === 'up' ? 'M19 37L22 6M8 18L22 6L34 19' : 'M20 6L18 37M6 24L18 37L32 25'}/><path d={direction === 'up' ? 'M17 38L20 14' : 'M23 7L20 27'} strokeWidth="1.1"/></g></svg>
  </span>;
}

function MonthCard({ entry, index }: { entry: SigmaMonth; index: number }) {
  return <article className={`month-card month-${entry.theme}`} data-reveal>
    <div className="month-copy">
      <div className="month-meta"><span>{entry.year}</span>{index === 0 && <span className="latest">Latest</span>}</div>
      <h3>{entry.month}<span>.</span></h3>
      <div className="award"><span className="small-label">Sigma of the month</span><p className="award-name">{entry.sigma}</p></div>
      <div className="award"><span className="small-label">Reason why</span><p className="award-reason">{entry.reason}</p></div>
      <div className="honourable"><span className="small-label">Honourable mention</span><p>{entry.honourableMention}</p></div>
    </div>
    <div className="month-visual"><MonthArt theme={entry.theme}/></div>
  </article>;
}

export default function Home() {
  useEffect(() => startMotion(), []);
  return <main className="site" id="frostflight">
    <header className="header" id="top">
      <a className="wordmark" href="#top" aria-label="Frostflight home">frostflight<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#opps">Opps</a><a href="#cleanup">Cleaning</a><a href="#archive">Monthly</a></nav>
      <button className="motion-toggle" type="button" aria-pressed="false">Motion on</button>
    </header>
    <section className="ranking-section" id="opps" aria-labelledby="ranking-title">
      <div className="title-row">
        <div className="title-block">
          <h1 id="ranking-title"><span className="house-name">Penny Road Sigmas</span><span className="sr-only">Top 5 Opps</span><OppTag/></h1>
          <p className="domain-note">Couldn’t be asked to buy a new domain, so we’re just repurposing this one.</p>
        </div>
        <div className="ranking-meta">
          <span className="live-label"><i/> Live rankings</span>
          <div><span className="small-label">UK time</span><Clock/></div>
          <div><span className="small-label">Last updated</span><strong>{LAST_UPDATED || '–– / –– / ––––'}</strong></div>
        </div>
      </div>
      <ol className="rank-list">
        {rankings.map((entry, index) => <li className="rank-row" key={index} style={{animationDelay: `${index * 65}ms`}}>
          <div className="rank-number"><span>{String(index+1).padStart(2,'0')}</span>{index === 0 && <svg className="rank-ring" viewBox="0 0 100 66" aria-hidden="true"><path d="M87 15Q57-6 18 15Q-1 29 15 46Q35 66 79 52Q99 43 89 24Q83 14 69 9"/><path d="M13 53Q37 60 61 56"/></svg>}</div>
          <div className="rank-info"><h2 className="rank-name">{entry.name}</h2><div className="rank-reason"><span className="small-label">Reason</span><p>{entry.reason}</p></div></div>
          <Movement direction={entry.movement}/>
        </li>)}
      </ol>
    </section>
    <section className="cleanup-section content-section" id="cleanup" aria-labelledby="cleanup-title">
      <div className="section-heading"><h2 id="cleanup-title">Cleaning heaven<span>.</span></h2></div>
      <div className="cleanup-layout" data-reveal>
        <div className="cleanup-graphic"><CleanupArt/></div>
        <div className="cleanup-board"><h3>Due to clean the house</h3><div className="schedule-header"><span>Name</span><span>Date due</span></div>{cleaners.map((person,index)=><div className="schedule-row" key={index}><span>{person.name}</span><span>{person.date}</span></div>)}</div>
      </div>
    </section>
    <section className="archive-section content-section" id="archive" aria-labelledby="archive-title">
      <div className="section-heading"><h2 id="archive-title">Sigma of the month<span>.</span></h2><span className="archive-note">Since September 2026</span></div>
      <div className="month-stack">{sigmaMonths.map((entry,index)=><MonthCard key={`${entry.month}-${entry.year}`} entry={entry} index={index}/>)}</div>
    </section>
    <footer className="footer"><a href="#top" className="wordmark">frostflight<span>.</span></a><a href="#top" className="back-top">Back to top ↑</a></footer>
  </main>;
}
