import LandingView from "../LandingView";
import { getCounts } from "../../../lib/landingCounts";

// /landing/scaled: same page, but the hero photos stretch to fill any screen width (hidden from Google).
export default function LandingScaled() {
  return <LandingView version={2} scaled counts={getCounts()} />;
}
