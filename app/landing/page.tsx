import LandingView from "./LandingView";
import { getCounts } from "../../lib/landingCounts";

// Preview address for the full landing page: egohlift.com/landing (hidden from Google).
// On launch day the "launch day" update moves it to the main address.
export default function Landing() {
  return <LandingView version={2} counts={getCounts()} />;
}
