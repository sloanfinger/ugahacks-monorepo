import type { ReactNode } from "react";
import styles from "../../styles/Splash.module.css";

const Splash = ({ children }: { children: ReactNode }) => {
  return (
    <div className="">
      <div className={styles.splashContainer}>
        <a style={{ alignSelf: "end", marginRight: "50px" }} target="_blank" rel="noopener noreferrer" href="http://hackp.ac/coc"><img style={{ height: "100px", }} src="/2025Badges/mlh-trust-badge-2025-white.png" alt="Major League Hacking Trust Badge 2025"></img></a>
        <div className={styles.logoContainer}>
          <img
            className={styles.mainLogo}
            src="/UHX_Transparent_White 1.png"
            alt="UGA Hacks Logo"
          />
        </div>
        <div className={styles.locationAndDateText}>
          <div className="grid md:grid-cols-2 gap-4 items-center" style={{ fontFamily: "'Distortion Dos Analogue', sans-serif" }}>
            <p
              className="text-lg md:text-2xl font-bold">
              UGA MILLER <br /> LEARNING CENTER
            </p>
            <p className="text-lg md:text-2xl font-bold">FEBRUARY<br />7-9,<br />2025</p>
          </div>
        </div>
        <div className="inline-block my-4 py-2 px-2 py-1 border-4 border-white text-white font-bold text-lg tracking-wider rounded-ee-3xl rounded-ss-3xl hover:animate-pulse hover:text-black transition duration-300">
          <button>
            <a href="https://ugahacks.com/" target="_blank" rel="noopener noreferrer" className={styles.registerButton}>
              Organization Page
            </a>
          </button>

        </div>
        <div className="mt-100" id="about">
        </div>
      </div>
      {/* EVERYTHING OUTSIDE HERE IS OUTSIDE OF THE BACKGROUND IMAGE */}
      <p className="mobile-about top-full text-black transform translate-x-1/4 translate-y-1 absolute text-4xl font-distortion">What Is <br></br>UGA Hacks?</p>
      <p className="mobile-about top-full text-black transform bg-pink-300 translate-x-2 translate-y-20 p-2 absolute text-xl">
        UGAHacks is an annual hackathon organized by fellow students at the University of Georgia in Athens, Georgia. Hackathons are all about groups of
        dedicated people coming together to create something amazing in an epic 48-hour programming sleepover. <br></br><br></br>
        Even though submitting a project is the main objective, that&apos;s not all there is. We&apos;ll have mentors, free food, video game competitions, workshops and more. There&apos;s even a workshop at the event for anyone that still needs to find some teammates!</p>

      <section id="faq" className={styles.headerTitle}>
        <h1 className="text-6xl p-8" style={{ fontFamily: "'Distortion Dos Analogue', sans-serif" }}>FAQ</h1>
        {children}
      </section>
    </div >
  );
};

export default Splash;
