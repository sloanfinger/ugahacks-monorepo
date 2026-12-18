import styles from "../styles/Sponsors.module.css";
const echo3d = "/sponsors/echo3d.png";
const oreilly = "/sponsors/oreilly.png";
const statefarm = "/sponsors/statefarm.png";
const hpcc = "/sponsors/hpcc.png";
const aifutures = "/sponsors/AI_Futures.png";

function Sponsors() {
  return (
    <>
      <div className={styles.mainContainer}>
        <div className={styles.sponsorsParentContainer}>
          <div className={styles.top_sponsor}>
            <div className={styles.sponsor_container}>
              <a
                href="https://hpccsystems.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  className={styles.big_sponsor_logo}
                  src={hpcc}
                  alt="hpcc"
                  id={styles.hpcc}
                />
              </a>
            </div>
          </div>
          <div className={styles.mid_sponsor}>
            <div className={styles.sponsor_container}>
              <a
                href="https://www.statefarm.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  className={styles.mid_sponsor_logo}
                  src={statefarm}
                  alt="statefarm"
                  id={styles.statefarm}
                />
              </a>
            </div>
            <div
              className={`${styles.sponsor_container} ${styles.ai_futures_logo}`}
            >
              <a href="https://aifutures.us/" target="_blank" rel="noreferrer">
                <img
                  src={aifutures}
                  alt="AI Futures logo"
                  width={1579}
                  height={338}
                  style={{ maxWidth: "100%", height: "auto" }}
                  id={styles.aifutures}
                />
              </a>
            </div>
          </div>
          <div className={styles.bot_sponsor}>
            <div className={styles.sponsor_container}>
              <a
                href="https://www.echo3d.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  className={styles.bot_sponsor_logo}
                  src={echo3d}
                  alt="echo3d"
                  id={styles.echo3d}
                />
              </a>
            </div>

            <div className={styles.sponsor_container}>
              <a
                href="https://www.oreilly.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  className={styles.bot_sponsor_logo}
                  src={oreilly}
                  alt="oreilly"
                  id={styles.oreilly}
                />
              </a>
            </div>
          </div>
        </div>
        <div className={styles.buttonContainer}>
          <a
            className={styles.sponsorshipLink}
            href="/UGAHacks9SponsorshipPacket.pdf"
            target="_blank" // Open in new tab
            rel="noopener noreferrer" // For security
          >
            <button className={styles.sponsorshipPacketButton}>
              Sponsorship Packet
            </button>
          </a>
          <p className={styles.buttonHeading}>
            This event is supported in part by the President&apos;s Venture Fund
            through the generous gifts of University of Georgia donors.
          </p>
        </div>
      </div>
    </>
  );
}

export default Sponsors;
