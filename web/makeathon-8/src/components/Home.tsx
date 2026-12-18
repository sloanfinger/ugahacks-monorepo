import PageStyles from "./PageStyles";
import Splash from "./Splash";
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
      <About />
      <Schedule />
      <FAQ />
      <Sponsors />
      <Footer />
    </div>
    </PageStyles>
  );
}
