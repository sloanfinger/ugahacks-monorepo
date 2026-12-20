
import styles from "../../styles/Team.module.css";

export default function Team() {
  return (
    <div id="team" className={styles.team}>
      <img
        src="/OurTeam.svg"
        alt="Team image"
        className={styles["team-image"]}
        width={1920}
        height={1080}
      />
      <a href="https://ugahacks.com/#team" target="_blank" rel="noreferrer" className={styles["team-button"]}>
          <div className={styles["image-container"]}>
            <img
              src="/VisitTeamPage.svg"
              alt="Visit Team Page"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
      </a>
      <div className={styles["cool-image-container"]}>
        <img
          src="/hacksteam (1).svg"
          alt="UGAHacks team artwork"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    </div>
  );
}
