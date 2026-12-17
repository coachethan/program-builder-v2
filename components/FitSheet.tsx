"use client";

import { MutableRefObject, ReactNode, useLayoutEffect, useRef, useState } from "react";

// Shows a fixed-width picture (like the sample sheet) scaled to fit whatever space it is given, so
// the whole table is visible with no sideways swiping. "zoom" makes it bigger than the space; the
// outer box then scrolls so people can look closer.
export default function FitSheet({
  width,
  zoom = 1,
  className = "",
  boxRef,
  children
}: {
  width: number;
  zoom?: number;
  className?: string;
  // Optional: lets the parent reach the scrolling box (used for pinch-to-zoom).
  boxRef?: MutableRefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement | null>(null);
  const inner = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.3);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!wrap.current || !inner.current) return;
      const s = (wrap.current.clientWidth / width) * zoom;
      setScale(s);
      setHeight(inner.current.offsetHeight * s);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    if (inner.current) ro.observe(inner.current);
    return () => ro.disconnect();
  }, [width, zoom]);

  return (
    <div
      ref={(el) => {
        wrap.current = el;
        if (boxRef) boxRef.current = el;
      }}
      className={className}
    >
      <div style={{ width: width * scale, height }}>
        <div ref={inner} style={{ width, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
