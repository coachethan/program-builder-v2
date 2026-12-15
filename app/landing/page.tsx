import LandingView from "./LandingView";

// The main landing page (/landing) is version 2: no prices shown, the only way to apply is the
// enquiry form. Version 1 (the full page with the three paid services) lives at /landing/v1.
export default function Landing() {
  return <LandingView version={2} />;
}
