import LandingView from "../LandingView";

// /landing/v2: the full page with the three paid services (1:1, Online Training Teams, Custom
// Program Template) and the enquiry form. The main /landing page is the form-only version.
export default function LandingWithServices() {
  return <LandingView version={1} />;
}
