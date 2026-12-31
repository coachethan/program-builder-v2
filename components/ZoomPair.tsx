"use client";

import { useRef, useState, PointerEvent, WheelEvent } from "react";

// The two small pictures on the sign-up page. Tap one to open a full-screen zoom view:
// pinch or scroll wheel to zoom, drag to move, double-tap to zoom, Esc or the X to close.
export default function ZoomPair({ sheetSrc, builderSrc }: { sheetSrc: string; builderSrc: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [view, setView] = useState({ s: 1, x: 0, y: 0 });
  const ptr = useRef(new Map<number, [number, number]>());
  const pinch = useRef({ d: 0, s: 1 });

  function show(src: string) {
    setView({ s: 1, x: 0, y: 0 });
    setOpen(src);
  }
  function zoomAt(f: number, cx: number, cy: number) {
    setView((v) => {
      const ns = Math.min(6, Math.max(1, v.s * f));
      if (ns === 1) return { s: 1, x: 0, y: 0 };
      const px = cx - (window.innerWidth / 2 + v.x);
      const py = cy - (window.innerHeight / 2 + v.y);
      return { s: ns, x: v.x - px * (ns / v.s - 1), y: v.y - py * (ns / v.s - 1) };
    });
  }
  const mid = () => [window.innerWidth / 2, window.innerHeight / 2] as const;

  function onWheel(e: WheelEvent<HTMLDivElement>) {
    zoomAt(Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY);
  }
  function onDown(e: PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("button")) return;
    ptr.current.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptr.current.size === 2) {
      const [a, b] = Array.from(ptr.current.values());
      pinch.current = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), s: view.s };
    }
  }
  function onMove(e: PointerEvent<HTMLDivElement>) {
    const p = ptr.current.get(e.pointerId);
    if (!p) return;
    if (ptr.current.size === 1 && view.s > 1) {
      const dx = e.clientX - p[0];
      const dy = e.clientY - p[1];
      setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }));
    }
    ptr.current.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptr.current.size === 2) {
      const [a, b] = Array.from(ptr.current.values());
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      zoomAt((pinch.current.s * d) / pinch.current.d / view.s, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    }
  }
  function onUp(e: PointerEvent<HTMLDivElement>) {
    ptr.current.delete(e.pointerId);
  }

  return (
    <>
      <div className="imgs">
        <button type="button" className="prev a" onClick={() => show(sheetSrc)} aria-label="Open the sample tracker full screen">
          <img src={sheetSrc} alt="Sample program tracker" />
        </button>
        <button type="button" className="prev b" onClick={() => show(builderSrc)} aria-label="Open the builder start page full screen">
          <img src={builderSrc} alt="Program builder start page" />
        </button>
      </div>
      {open && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => el?.focus()}
          onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          onWheel={onWheel}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <span className="tip">Scroll or pinch to zoom, drag to move</span>
          <button type="button" className="x" aria-label="Close" onClick={() => setOpen(null)}>&times;</button>
          <button type="button" className="m" aria-label="Zoom out" onClick={() => zoomAt(1 / 1.4, ...mid())}>&minus;</button>
          <button type="button" className="p" aria-label="Zoom in" onClick={() => zoomAt(1.4, ...mid())}>+</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={open}
            alt=""
            draggable={false}
            style={{ transform: `translate(${view.x}px,${view.y}px) scale(${view.s})` }}
            onDoubleClick={(e) => zoomAt(view.s > 1 ? 1 / view.s : 2.5, e.clientX, e.clientY)}
          />
        </div>
      )}
    </>
  );
}
