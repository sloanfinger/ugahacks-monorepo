import About from "./About/About";
import FAQ from "./FAQ/FAQ";
import CovidFAQ from "./FAQ/CovidFAQ";
import Questions from "./FAQ/Questions";
import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import Hero from "./Hero/Hero";
import Schedule from "./Schedule/Schedule";
import Day from "./Schedule/Day";
import Splash from "./Splash/Splash";
import Sponsors from "./Sponsors/Sponsors";
import SponsorLogo from "./Sponsors/SponsorLogo";
import Tracks from "./Tracks/Tracks";
import PageStyles from "./PageStyles";

// Next.js served every module under pages/components as a page, with no props.
export const legacyRoutes = [
  "About", "About/About", "FAQ", "FAQ/FAQ", "FAQ/CovidFAQ", "FAQ/Questions",
  "Footer", "Footer/Footer", "Header", "Header/Header", "Hero", "Hero/Hero",
  "Schedule", "Schedule/Schedule", "Schedule/Day", "Splash", "Splash/Splash",
  "Sponsors", "Sponsors/Sponsors", "Sponsors/SponsorLogo", "Tracks", "Tracks/Tracks",
];

export default function LegacyView({ route }: { route: string }) {
  return <PageStyles>{view(route)}</PageStyles>;
}

function view(route: string) {
  const Page = pages[route] ?? pages[route.split("/")[0]];
  return <Page />;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const pages: Record<string, any> = {
  "FAQ/CovidFAQ": CovidFAQ,
  "FAQ/Questions": Questions,
  "Schedule/Day": Day,
  "Sponsors/SponsorLogo": SponsorLogo,
  About,
  FAQ,
  Footer,
  Header,
  Hero,
  Schedule,
  Splash,
  Sponsors,
  Tracks,
};
