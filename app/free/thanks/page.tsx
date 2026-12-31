import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Success! | EGOHLIFT",
  robots: { index: false, follow: false },
};

export default function ThanksPage() {
  return (
    <main className="pg th">
      <div className="ty">
        <div className="cakebox">
          <img src="/images/free/cake.jpg" alt="" />
          <div className="tick">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
        </div>
        <div className="msg">
          <h3>
            Your very own
            <br className="mbr" /> program tracker
            <span>On its way to you now</span>
          </h3>
          <p>
            Check your email (and spam)
            <b>Enjoy!</b>
          </p>
        </div>
      </div>
      <a className="lg" href="/" aria-label="EGOHLIFT COACHING - back to the home page">
        <img className="logo" src="/images/egohlift-logo.svg" alt="EGOHLIFT COACHING" />
      </a>
    </main>
  );
}
