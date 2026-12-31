import type { Metadata } from "next";
import ZoomPair from "@/components/ZoomPair";
import SignupForm from "./SignupForm";

// Keeps the page out of Google until you go live. Delete the "robots" line on launch day.
export const metadata: Metadata = {
  title: "Free Program Builder | EGOHLIFT",
  robots: { index: false, follow: false },
};

export default function FreePage() {
  return (
    <main className="pg">
      <a className="lg" href="/" aria-label="EGOHLIFT COACHING - back to the home page">
        <img className="logo" src="/images/egohlift-logo.svg" alt="EGOHLIFT COACHING" />
      </a>
      <div className="two">
        <ZoomPair
          sheetSrc="/images/free/sheet.jpg"
          builderSrc="/images/free/builder.jpg"
        />
        <div className="card">
          <span className="chip">FREE PROGRAM BUILDER</span>
          <h3>
            Build your own
            <br />
            <span>8-week program</span>
          </h3>
          <p className="sub2">Just tell me where to send it, takes 10sec.</p>
          <SignupForm />
        </div>
      </div>
    </main>
  );
}
