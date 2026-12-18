import PageStyles from "./PageStyles";
import Splash from "./Splash";
import HallOfFame from "./HallOfFame";
import About from "./About";
import Schedule from "./Schedule";
import FAQ from "./FAQ";
import Sponsors from "./Sponsors";
import Footer from "./Footer";

export default function Home() {
  return (
    <PageStyles>
      <div>
        <Splash />
        <HallOfFame />
        <About />
        <Schedule />
        <FAQ />
        <Sponsors />
        <Footer />
      </div>
    </PageStyles>
  );
}
