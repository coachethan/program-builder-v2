import type { Metadata } from "next";

// Temporary home page until the full landing page goes live on 4 January.
// It has no "noindex" on purpose: Google must be able to read it to approve the sign-in branding.
export const metadata: Metadata = {
  title: "EGOHLIFT COACHING",
  description:
    "EGOHLIFT COACHING is online personal coaching. The free Program Builder creates an 8-week hypertrophy program and saves it as a Google Sheet in your own Google Drive.",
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
        padding: "32px 24px 90px",
        position: "relative",
        textAlign: "center",
      }}
    >
      <style>{`
        @keyframes eh-load{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}
        @keyframes eh-glow{0%,100%{opacity:.6}50%{opacity:1}}
        .eh-links a{color:#6b7380;text-decoration:underline;text-underline-offset:3px}
        .eh-links a:hover{color:#34d399}
      `}</style>
      <img
        src="/images/egohlift-logo.svg"
        alt="EGOHLIFT COACHING"
        style={{ width: "min(300px, 72vw)", height: "auto", animation: "eh-glow 2.4s ease-in-out infinite" }}
      />
      <div style={{ width: "min(220px, 56vw)", height: 4, borderRadius: 4, background: "#1c222c", overflow: "hidden" }}>
        <div style={{ width: "40%", height: "100%", borderRadius: 4, background: "#22c58b", animation: "eh-load 1.6s ease-in-out infinite" }} />
      </div>
      <footer
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 18,
          padding: "0 24px",
          textAlign: "center",
          color: "#6b7380",
          fontSize: 11.5,
          lineHeight: 1.6,
        }}
      >
        <p style={{ margin: "0 auto", maxWidth: 520 }}>
          EGOHLIFT COACHING offers online personal coaching. The free{" "}
          <a href="/build" style={{ color: "#6b7380", textDecoration: "underline", textUnderlineOffset: 3 }}>Program Builder</a>{" "}
          creates an 8-week hypertrophy program and, if you choose to export it, saves it as a Google
          Sheet in your own Google Drive.
        </p>
        <p className="eh-links" style={{ margin: "6px 0 0" }}>
          <a href="/privacy">Privacy Policy</a> &nbsp;·&nbsp; <a href="/terms">Terms of Service</a>
        </p>
      </footer>
    </main>
  );
}
