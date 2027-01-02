"use client";
import { useEffect, useRef, useState, MouseEvent } from "react";
import "./landing.css";
import { LINKS, RESULT_CLIENTS, MESSAGE_COUNT, SIDE_PHOTOS, HERO_MOBILE, HERO_FIT, NAV, FEATURES, STEPS, STEP1_V2, INCLUDED, TEAM_INCLUDED, PROGRAM_STEPS, SIDE_EFFECTS, FAQ } from "../../lib/landingContent";

const ICONS: Record<string, string[]> = {
  phone: ["M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"],
  trend: ["M22 7l-8.5 8.5-5-5L2 17", "M16 7h6v6"],
  video: ["M23 7l-7 5 7 5z", "M3 5h13a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"],
  clip: ["M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2", "M9 3h6v4H9z", "M9 14l2 2 4-4"],
  fork: ["M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", "M7 2v20", "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "M9 12l2 2 4-4"],
  check: ["M9 11l3 3L22 4", "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"],
  dumbbell: ["m6.5 6.5 11 11", "m21 21-1-1", "m3 3 1 1", "m18 22 4-4", "m2 6 4-4", "m3 10 7-7", "m14 21 7-7"],
  insta: ["M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z", "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", "M17.5 6.5h.01"],
  arrow: ["M5 12h14", "M12 5l7 7-7 7"],
  cliplist: ["M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2", "M9 3h6v4H9z", "M9 12h6", "M9 16h6"],
  down: ["M12 5v14", "M19 12l-7 7-7-7"],
  plus: ["M12 5v14", "M5 12h14"],
  minus: ["M5 12h14"],
  left: ["M15 18l-6-6 6-6"],
  right: ["M9 18l6-6-6-6"],
  menu: ["M3 6h18", "M3 12h18", "M3 18h18"],
  x: ["M18 6L6 18", "M6 6l12 12"],
};
const I = ({ n, s = 22 }: { n: string; s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONS[n].map((d) => <path key={d} d={d} />)}
  </svg>
);
const TT = "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z";
// Plain text with **bold** and [link text](address). Links open in a new tab.
const Rich = ({ t }: { t: string }) => (
  <>
    {t.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((x, i) => {
      if (x.startsWith("**") && x.endsWith("**")) return <b key={i}>{x.slice(2, -2)}</b>;
      const m = x.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) return <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className="rich-link"><b><u>{m[1]}</u></b></a>;
      return x;
    })}
  </>
);
const p2 = (n: number) => String(n).padStart(2, "0");
const Ph = ({ src, label }: { src: string; label: string }) => (
  <div className="ph"><span>{label}</span><img src={src} alt="" loading="lazy" draggable={false} onError={(e) => (e.currentTarget.style.display = "none")} /></div>
);

/* Hero video: starts muted on its own (plays only while on screen); a tap restarts it from the beginning with sound. */
function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const soundOn = useRef(false);
  const [sound, setSound] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (soundOn.current) return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const start = () => {
    const v = ref.current;
    if (!v) return;
    soundOn.current = true;
    v.pause();            // stop first, so no old audio leaks out when we unmute
    v.loop = false;
    v.muted = false;      // done inside the tap, so the browser allows sound
    setSound(true);
    let fired = false;
    const go = () => {
      if (fired) return;
      fired = true;
      v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    };
    // wait until the picture at 0:00 is really loaded, so sound and picture start together
    const ready = () => { if (v.readyState >= 3) go(); else v.addEventListener("canplay", go, { once: true }); };
    setTimeout(go, 3000); // safety net
    if (v.currentTime === 0) ready();
    else { v.addEventListener("seeked", ready, { once: true }); v.currentTime = 0; }
  };
  return (
    <>
      <video ref={ref} src={src} poster={poster} muted loop autoPlay playsInline preload="auto" onClick={() => { const v = ref.current; if (v && soundOn.current && !v.controls) v.controls = true; }} />
      {!sound && (
        <button type="button" className="vtap" onClick={start} aria-label="Play video with sound">
          <span className="vpill">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M22 9l-6 6M16 9l6 6" /></svg>
            Tap for sound
          </span>
        </button>
      )}
    </>
  );
}

function Results({ n = RESULT_CLIENTS }: { n?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [a, setA] = useState(0);
  const N = n;
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const step = () => {
    const k = ref.current!.children;
    return k.length > 1 ? (k[1] as HTMLElement).offsetLeft - (k[0] as HTMLElement).offsetLeft : 1;
  };
  // The cards are shown three times in a row (before, middle, after). We rest on the middle set, and
  // after each swipe we quietly jump back to it, so going past the last card lands on the first
  // (and the other way round) with no end.
  useEffect(() => {
    if (ref.current) ref.current.scrollLeft = N * step();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [N]);
  const normalize = () => {
    const el = ref.current;
    if (!el) return;
    const s = step();
    const set = N * s;
    const pos = el.scrollLeft;
    let np = pos;
    if (pos < set - 2) np = pos + set;
    else if (pos > 2 * set - s + 2) np = pos - set;
    if (np !== pos) {
      el.style.scrollSnapType = "none";
      el.scrollLeft = np;
      requestAnimationFrame(() => {
        el.style.scrollSnapType = "";
      });
    }
  };
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    setA((((Math.round(el.scrollLeft / step()) % N) + N) % N));
    if (idle.current) clearTimeout(idle.current);
    idle.current = setTimeout(normalize, 140);
  };
  const by = (d: number) => ref.current!.scrollBy({ left: d * step(), behavior: "smooth" });
  const drag = useRef({ x: 0, s: 0, on: false });
  const release = () => {
    if (!drag.current.on) return;
    drag.current.on = false;
    ref.current!.classList.remove("drg");
    ref.current!.scrollTo({ left: Math.round(ref.current!.scrollLeft / step()) * step(), behavior: "smooth" });
  };
  return (
    <div className="car">
      <button className="ar l" aria-label="Previous" onClick={() => by(-1)}><I n="left" /></button>
      <div className="trk" ref={ref}
        onMouseDown={(e) => { drag.current = { x: e.clientX, s: ref.current!.scrollLeft, on: true }; }}
        onMouseMove={(e) => { if (drag.current.on) { ref.current!.classList.add("drg"); ref.current!.scrollLeft = drag.current.s - (e.clientX - drag.current.x); } }}
        onMouseUp={release} onMouseLeave={release}
        onScroll={onScroll}>
        {Array.from({ length: 3 * N }, (_, k) => {
          const i = k % N;
          return (
            <div className="cd" key={k}>
              <div className="pair">
                <Ph src={`/images/results/result-${p2(i * 2 + 1)}.jpg`} label="Photo" />
                <Ph src={`/images/results/result-${p2(i * 2 + 2)}.jpg`} label="Photo" />
              </div>
            </div>
          );
        })}
      </div>
      <button className="ar r" aria-label="Next" onClick={() => by(1)}><I n="right" /></button>
      <div className="dots">
        {Array.from({ length: N }, (_, i) => (
          <i key={i} className={i === a ? "on" : ""} onClick={() => ref.current!.scrollTo({ left: (N + i) * step(), behavior: "smooth" })} />
        ))}
      </div>
    </div>
  );
}

function Messages({ n = MESSAGE_COUNT }: { n?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const hold = useRef(false);
  const drag = useRef({ x: 0, s: 0, on: false });
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, last = 0, pos = 0;
    const tick = (t: number) => {
      const dt = last ? Math.min(t - last, 50) : 0;
      last = t;
      const half = el.scrollWidth / 2;
      if (Math.abs(el.scrollLeft - pos) > 1.5) pos = el.scrollLeft;
      if (!hold.current) pos += dt * 0.07;
      let wrapped = false;
      if (half > el.clientWidth) {
        if (pos >= half) { pos -= half; wrapped = true; }
        else if (pos <= 0) { pos += half; wrapped = true; }
      }
      if (!hold.current || wrapped) el.scrollLeft = pos;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div
      className="mq" ref={ref}
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => { hold.current = false; drag.current.on = false; }}
      onTouchStart={() => (hold.current = true)}
      onTouchEnd={() => (hold.current = false)}
      onMouseDown={(e) => { drag.current = { x: e.clientX, s: ref.current!.scrollLeft, on: true }; }}
      onMouseMove={(e) => { if (drag.current.on) ref.current!.scrollLeft = drag.current.s - (e.clientX - drag.current.x); }}
      onMouseUp={() => (drag.current.on = false)}
    >
      {[0, 1].flatMap((r) =>
        Array.from({ length: n }, (_, i) => (
          <div className="mi" key={`${r}-${i}`}>
            <span>Message</span>
            <img src={`/images/messages/message-${p2(i + 1)}.jpg`} alt="" draggable={false} decoding="async"
              ref={(el) => { if (el && el.complete && el.naturalWidth) { (el.previousElementSibling as HTMLElement).style.display = "none"; (el.parentElement as HTMLElement).style.minWidth = "0"; } }}
              onLoad={(e) => { (e.currentTarget.previousElementSibling as HTMLElement).style.display = "none"; (e.currentTarget.parentElement as HTMLElement).style.minWidth = "0"; }}
              onError={(e) => (e.currentTarget.style.display = "none")} />
          </div>
        ))
      )}
    </div>
  );
}

function Deck({ count = SIDE_PHOTOS }: { count?: number }) {
  const n = count;
  const [i, setI] = useState(0);
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);
  const end = () => {
    if (start.current === null) return;
    start.current = null;
    if (dx < -50) setI((i + 1) % n);
    else if (dx > 50) setI((i - 1 + n) % n);
    setDx(0);
  };
  return (
    <div className="dw">
      <div className="deck"
        onPointerDown={(e) => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (start.current !== null) setDx(e.clientX - start.current); }}
        onPointerUp={end} onPointerCancel={end}>
        {Array.from({ length: n }, (_, k) => {
          const o = (k - i + n) % n;
          const style = o === 0
            ? { transform: `translateX(${dx}px) rotate(${dx / 18}deg)`, transition: dx === 0 ? "transform .25s" : "none" }
            : { transform: `translate(${o * 9}px,${o * 9}px) scale(${1 - o * 0.05}) rotate(${o % 2 ? 3 : -3}deg)`, opacity: o > 2 ? 0 : 1 };
          return <div className="dc" key={k} style={{ ...style, zIndex: n - o }}><Ph src={`/images/side/side-${p2(k + 1)}.jpg`} label="photo" /></div>;
        })}
      </div>
      <div className="dots">{Array.from({ length: n }, (_, k) => <i key={k} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>
    </div>
  );
}

function Body({ a }: { a: string[] }) {
  const out: JSX.Element[] = [];
  let ul: string[] = [];
  const flush = () => {
    if (ul.length) out.push(<ul key={"u" + out.length}>{ul.map((x, i) => <li key={i}><Rich t={x} /></li>)}</ul>);
    ul = [];
  };
  a.forEach((l, i) => {
    if (l.startsWith("- ")) ul.push(l.slice(2));
    else { flush(); out.push(<p key={i}><Rich t={l} /></p>); }
  });
  flush();
  return <div className="fb">{out}</div>;
}

export type PhotoCounts = { results: number; messages: number; side: number; coach?: boolean };

export default function Landing({ version = 1, scaled = false, counts }: { version?: 1 | 2; scaled?: boolean; counts?: PhotoCounts }) {
  const [hm, setHm] = useState<number>(HERO_MOBILE);
  const [hf, setHf] = useState<number>(HERO_FIT);
  const steps = version === 2 ? [STEP1_V2, ...STEPS.slice(1)] : STEPS;
  const faqs = FAQ.filter((f) => version === 1 || !f.v1Only);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    const b = Number(qs.get("hm"));
    if (b >= 1 && b <= 4) setHm(b);
    const f = qs.get("hf");
    if (f === "0" || f === "1") setHf(Number(f));
    if (LINKS.tally) {
      // Tally's standard embed loader
      const w = "https://tally.so/widgets/embed.js";
      const load = () => {
        const T = (window as unknown as { Tally?: { loadEmbeds: () => void } }).Tally;
        if (T) T.loadEmbeds();
        else document.querySelectorAll<HTMLIFrameElement>("iframe[data-tally-src]:not([src])").forEach((f) => { f.src = f.dataset.tallySrc || ""; });
      };
      if ((window as unknown as { Tally?: unknown }).Tally) load();
      else if (!document.querySelector(`script[src="${w}"]`)) {
        const sc = document.createElement("script");
        sc.src = w; sc.onload = load; sc.onerror = load;
        document.body.appendChild(sc);
      } else load();
    }
  }, []);

  // Opens FAQ question 1 and scrolls to it
  const faq = (e: MouseEvent) => {
    e.preventDefault();
    setOpen(0);
    setMenu(false);
    setTimeout(() => document.getElementById("faq-1")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  return (
    <div className="lp">
      <header className="hd">
        <div className="hd-in">
          <a href="#ch1" className="brand" aria-label="EGOHLIFT COACHING"><img className="logo" src="/images/egohlift-logo-compact.svg" alt="EGOHLIFT COACHING" /></a>
          <nav className="nav">{NAV.map(([l, id]) => <a key={id} href={"#" + id}>{l}</a>)}</nav>
          <a href="#ch5" className="btn b1 sm">Apply now</a>
          <button className="burger" aria-label="Menu" onClick={() => setMenu(!menu)}><I n={menu ? "x" : "menu"} /></button>
        </div>
        {menu && (
          <div className="drop">
            {NAV.map(([l, id]) => <a key={id} href={"#" + id} onClick={() => setMenu(false)}>{l}</a>)}
          </div>
        )}
      </header>

      {/* CHAPTER 1: HERO */}
      <section id="ch1" className={"hero hm" + hm + " hf" + hf + (scaled ? " hs" : "")}>
        <div className="herobg" aria-hidden="true"><div className="stage"><i className="hb1" /><i className="hb2" /><i className="hb3" /></div></div>
        <div className="in">
        <h1><span className="l1">Build and live the</span><br /><span className="l2 g">best version of you</span></h1>
        <p className="cap">Personal coaching built around your goals and lifestyle — giving you the tools<br className="dbr" /> to continue making progress for life</p>
        <details className="g1">
          <summary><I n="shield" s={16} /> 60-DAY MONEY-BACK GUARANTEE <span className="chev">⌄</span></summary>
          <p>Progress in 60 days, or it’s 100% of your money back.</p>
          <a href="#faq-1" onClick={faq} className="gl">Learn more</a>
        </details>
        <div className="video">
          {LINKS.video
            ? (/\.(mp4|webm|mov)(\?.*)?$/i.test(LINKS.video)
              ? <HeroVideo src={LINKS.video} poster={LINKS.videoPoster || undefined} />
              : <iframe src={LINKS.video} title="Intro video" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />)
            : <i className="play" />}
        </div>
        <div className="btns">
          <a className="btn b1" href="#ch5">Apply now <I n="arrow" s={16} /></a>
          <a className="btn b2" href="#ch3">Learn more</a>
        </div>
        <div className="btns" style={{ marginTop: 12 }}>
          <a className="btn b3" href={LINKS.builder}><span className="g">FREE</span> PROGRAM BUILDER</a>
        </div>
        <div className="stats">
          <div><b>100%</b><span>personalized</span></div><i className="sep" />
          <div><b>8 weeks</b><span>to see remarkable results</span></div>
        </div>
        <a href="#ch2" className="down" aria-label="Scroll down"><I n="down" /></a>
      </div></section>

      {/* CHAPTER 2: PROOF IN RESULTS */}
      <section id="ch2"><div className="in">
        <p className="tag">PROOF IN RESULTS</p>
        <h2>Client Transformations</h2>
        <p className="sub">Real lives. Real transformations. Real impact.</p>
        <Results n={counts?.results} />
        <Messages n={counts?.messages} />
      </div></section>

      {/* CHAPTER 3: WHAT YOU GET */}
      <section id="ch3"><div className="in">
        <p className="tag">WHAT YOU GET</p>
        <h2>Everything you need to transform</h2>
        <p className="sub bal">Training you look forward to. Meals you<br className="mbr5" /> enjoy. No extreme<br className="dbr3" /> diets, crazy bulks,<br className="mbr5" /> or <span className="nw">program-hopping&nbsp;—&nbsp;just</span> structure<br className="mbr5" /> that<br className="dbr3" /> fits your life, your schedule.<br className="mbr5" /> Life-long habits, long term results.</p>
        <div className="grid g3">
          {FEATURES.map((f) => (
            <div className="cx" key={f.t}>
              <div className="ic"><I n={f.i} /></div>
              <h3>{f.t}</h3><p>{f.d}</p>
            </div>
          ))}
        </div>
      </div></section>

      {/* CHAPTER 4: HOW IT WORKS */}
      <section id="ch4"><div className="in">
        <p className="tag">HOW IT WORKS</p>
        <h2>Your next steps</h2>
        <div className="grid g3">
          {steps.map((s, i) => (
            <div className="cx" key={s.t}>
              <div className="ic"><I n={s.i} /><span className="bd">{i + 1}</span></div>
              <div className="bn">{p2(i + 1)}</div>
              <h3>{s.t}</h3><p>{s.l}{"br" in s && s.br ? <br /> : " "}{s.d}</p>
            </div>
          ))}
        </div>
        <a className="btn b1 mt" href="#ch5">Step 1 - Apply now <I n="down" s={16} /></a>
      </div></section>

      {/* CHAPTER 5: READY TO TRANSFORM */}
      <section id="ch5"><div className="in">
        <p className="tag">READY TO TRANSFORM?</p>
        <h2>Let’s get to work</h2>
        {version === 1 && (
        <div className="tiers">
          <div className="svc">
            <h3>1:1 Online Coaching</h3>
            <div className="price">$100 <small>(SGD)</small> <span>per week</span></div>
            <p className="mut">8-week minimum</p>
            <a href="#faq-1" onClick={faq} className="gl"><I n="shield" s={16} /> 60-day money-back guarantee</a>
            <div className="inc">
              <div className="ih">WHAT’S INCLUDED <I n="down" s={14} /></div>
              <ul>{INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <a className="btn b1" href={LINKS.stripe || "#ch5"}>Start coaching</a>
          </div>
          <div className="svc">
            <h3>Online Training Teams</h3>
            <div className="price">$1 <small>(SGD)</small> <span>per day</span></div>
            <p className="mut">$30 per month</p>
            <p className="mut sub2">(unsubscribe anytime)</p>
            <div className="inc">
              <div className="ih">WHAT’S INCLUDED <I n="down" s={14} /></div>
              <ul>{TEAM_INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <a className="btn b1" href={LINKS.team || "#ch5"}>Join team</a>
          </div>
          <div className="svc">
            <h3>Custom Program Template</h3>
            <div className="price">$75 <small>(SGD)</small> <span>one-time</span></div>
            <ol className="pst">
              {PROGRAM_STEPS.map(([t, l, d], i) => (
                <li key={t}><span className="num">{i + 1}</span><span><b>{t}</b><br /><small>{l}{d ? " " + d : ""}</small></span></li>
              ))}
            </ol>
            <a className="btn b1" href={LINKS.program || "#ch5"}>Book consultation</a>
          </div>
        </div>
        )}
        <div className={version === 1 ? "ap" : "ap solo"}>
          {version === 1 && (
            <>
              <h3>Prefer in-person coaching or got more questions?</h3>
              <h2>Let’s talk</h2>
            </>
          )}
          {LINKS.tally
            ? <div className="tfw"><iframe data-tally-src={`https://tally.so/embed/${LINKS.tally}?transparentBackground=1&dynamicHeight=1`} loading="lazy" width="100%" height="560" title="EGOHLIFT COACHING Enquiry Form" style={{ border: 0, display: "block" }} /></div>
            : <div className="tf">Application form goes here</div>}
        </div>
      </div></section>

      {/* CHAPTER 6: DISCLAIMER + FAQ */}
      <section id="ch6"><div className="in">
        <p className="tag">DISCLAIMER</p>
        <h2>Side-effects of<br className="mbr" /> EGOHLIFT COACHING<br />may include</h2>
        <div className="dis">
          <Deck count={counts?.side} />
          <ul>{SIDE_EFFECTS.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
        {counts?.coach !== false && <div className="coach">
          <p className="tag">MEET YOUR COACH</p>
          <h2>Who is Ethan</h2>
          <div className="ba">
            <div className="bc"><Ph src="/images/coach/before.jpg" label="before" /></div>
            <div className="bc"><Ph src="/images/coach/after.jpg" label="after" /></div>
          </div>
          <p className="sub bal">You see the end transformation, but not the BS along the way.<br className="dbr" /> I’ve lived through the mass gainers, the <span className="nw">no-carbs</span>, the 2hr <span className="nw">sessions&nbsp;—&nbsp;so</span> now you don’t have to.<br className="dbr" /> I help uncomplicate fitness, cut out the nonsense, and get you in shape. Simply.</p>
        </div>}
        <h2 className="mt2" id="faq">You’ve got questions?<br />I’ve got answers</h2>
        <div className="fq">
          {faqs.map((f, i) => (
            <div className={"fi" + (open === i ? " on" : "")} id={"faq-" + (i + 1)} key={f.q}>
              <button className="fh" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                <span>{f.q}</span><span className="pm"><I n={open === i ? "minus" : "plus"} s={16} /></span>
              </button>
              {open === i && <Body a={f.a} />}
            </div>
          ))}
        </div>
        <div className="close">
          <h2>Ready to transform<br />the <img className="inlogo" src="/images/egohlift-logo-header.svg" alt="EGOHLIFT" /> way?</h2>
          <p className="sub">Applications are now open.<br />Stop waiting to be ready. Just go for it. Now.</p>
          <a className="btn b1" href="#ch5">Let’s go</a>
        </div>
      </div></section>

      <footer className="ft">
        <div className="soc">
          <a className="ig" href={LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><I n="insta" /></a>
          <a className="ig" href={LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={TT} /></svg></a>
        </div>
        <p><a href="/privacy">Privacy Policy</a> &nbsp;|&nbsp; <a href="/terms">Terms of Service</a></p>
        <p>© 2026 EGOHLIFT. All rights reserved.</p>
      </footer>
    </div>
  );
}
