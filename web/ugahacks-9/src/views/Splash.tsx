import styles from "../styles/Splash.module.css";

function Splash() {
  return (
    <div>
      {/** byte punching through banner: */}
      <div className={styles.banner}>
        <div className={styles.imageContainer}>
          <img
            src="/banner2.svg"
            alt="uh9 banner"
            style={{ width: "100%", height: "auto" }}
            width={700}
            height={200}
          />
        </div>
      </div>

      {/** comic nav: */}
      <div className={styles.comic_nav}>
        <div className={styles.button_container}>
          <a href={"/about"} style={{ textDecoration: "none" }}>
            <img
              className={styles.button}
              src="/buttons/about.svg"
              style={{ width: "100%", height: "auto" }}
              alt="about button"
              width={125}
              height={161.8}
            />
            <div className={styles.button_text}>ABOUT</div>
          </a>
        </div>
        <div className={styles.button_container}>
          <a href={"/faq"} style={{ textDecoration: "none" }}>
            <img
              src="/buttons/faq.svg"
              style={{ width: "100%", height: "auto" }}
              alt="faq button"
              width={125}
              height={161.8}
            />
            <div className={styles.button_text}>FAQ</div>
          </a>
        </div>
        <div className={styles.button_container}>
          <a
            href={"https://ugahacks.com/#team"}
            style={{ textDecoration: "none" }}
          >
            <img
              src="/buttons/our_team.svg"
              style={{ width: "100%", height: "auto" }}
              alt="our team button"
              width={125}
              height={161.8}
            />
            <div className={styles.button_text}>OUR TEAM</div>
          </a>
        </div>
        <div className={styles.button_container}>
          <a href={"/sponsors"} style={{ textDecoration: "none" }}>
            <img
              src="/buttons/sponsors.svg"
              style={{ width: "100%", height: "auto" }}
              alt="sponsor button"
              width={125}
              height={161.8}
            />
            <div className={styles.button_text}>SPONSORS</div>
          </a>
        </div>
      </div>

      {/** speech bubbles: */}
      <div className={styles.speech_bubble1}>
        <img
          src="/speech_bubble_1.png"
          style={{ width: "100%", height: "auto" }}
          alt="speech bubble"
          width={280}
          height={200}
        />
      </div>
      <div className={styles.speech_bubble2}>
        <img
          src="/speech_bubble_2.png"
          style={{ width: "100%", height: "auto" }}
          alt="speech bubble"
          width={247}
          height={165}
        />
      </div>
      <div className={styles.exclamation}>
        <img
          src="/exclamation.svg"
          alt="exclamation point"
          width={225}
          height={225}
        />
      </div>

      {/** register button: */}
      <div className={styles.register_container}>
        <div className={styles.register_button}>
          <a
            href="https://mybyte.ugahacks.com/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/buttons/register_button.svg"
              style={{ width: "100%", height: "auto" }}
              alt="registration button"
              width={400}
              height={159.22}
            />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Splash;
