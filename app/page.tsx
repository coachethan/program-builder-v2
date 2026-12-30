import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EGOHLIFT COACHING",
  robots: { index: false, follow: false },
};

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100svh",
        background: "#0b0e14",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        padding: 24,
      }}
    >
      <style>{`
        @keyframes eh-load{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}
        @keyframes eh-glow{0%,100%{opacity:.55}50%{opacity:1}}
      `}</style>
      <img
        src="/images/egohlift-logo.svg"
        alt="EGOHLIFT COACHING"
        style={{
          width: "min(300px, 72vw)",
          height: "auto",
          animation: "eh-glow 2.4s ease-in-out infinite",
        }}
      />
      <div
        style={{
          width: "min(220px, 56vw)",
          height: 4,
          borderRadius: 4,
          background: "#1c222c",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "40%",
            height: "100%",
            borderRadius: 4,
            background: "#22c58b",
            animation: "eh-load 1.6s ease-in-out infinite",
          }}
        />
      </div>
    </main>
  );
}
