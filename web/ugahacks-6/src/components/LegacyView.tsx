import About from "./About/About";
import FAQ from "./FAQ/FAQ";
import CovidFAQ from "./FAQ/CovidFAQ";
import Questions from "./FAQ/Questions";
import Footer from "./Footer/Footer";
import HallOfFame from "./HallOfFame/HallOfFame";
import MediaCard from "./HallOfFame/MediaCard";
import Schedule from "./Schedule/Schedule";
import Day from "./Schedule/Day";
import Splash from "./Splash/Splash";
import Sponsors from "./Sponsors/Sponsors";
import SponsorLogo from "./Sponsors/SponsorLogo";
import Tracks from "./Tracks/Tracks";
import PageStyles from "./PageStyles";

// Next exposed default-export component modules and their index aliases as pages.
export const legacyRoutes = [
  "About", "About/About", "FAQ", "FAQ/FAQ", "FAQ/CovidFAQ", "FAQ/Questions",
  "Footer", "Footer/Footer", "HallOfFame", "HallOfFame/HallOfFame", "HallOfFame/MediaCard",
  "Schedule", "Schedule/Schedule", "Schedule/Day", "Splash", "Splash/Splash",
  "Sponsors", "Sponsors/Sponsors", "Sponsors/SponsorLogo", "Tracks", "Tracks/Tracks",
];

export default function LegacyView({ route }: { route: string }) {
  return <PageStyles>{view(route)}</PageStyles>;
}

function view(route: string) {
  switch (route) {
    case "FAQ/CovidFAQ": return <CovidFAQ />;
    case "FAQ/Questions": return <Questions />;
    case "HallOfFame/MediaCard": return <MediaCard />;
    case "Schedule/Day": return <Day />;
    case "Sponsors/SponsorLogo": return <SponsorLogo />;
  }
  switch (route.split("/")[0]) {
    case "About": return <About />;
    case "FAQ": return <FAQ />;
    case "Footer": return <Footer />;
    case "HallOfFame": return <HallOfFame />;
    case "Schedule": return <Schedule />;
    case "Splash": return <Splash />;
    case "Sponsors": return <Sponsors />;
    case "Tracks": return <Tracks />;
  }
}
