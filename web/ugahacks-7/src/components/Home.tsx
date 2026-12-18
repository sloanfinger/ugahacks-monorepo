import { ReactElement } from "react";
import { BrowserView, MobileView } from "react-device-detect";
import styles from "../styles/Home.module.css";
import Splash from "./Splash";
import MobileSite from "./mobileSite";
import NavBar from "./NavBar";
import Sponsors from "./Sponsors";
import Schedule from "./Schedule";
import TaskBar from "./TaskBar";

export default function Home(): ReactElement {
  const bodystyle = {
    overflow: 'hidden'
  }

  return (
    <>
      <BrowserView>
        <div className={styles.container}>
          <Splash />
          <NavBar />
          <TaskBar />
        </div>
      </BrowserView>
      
      <MobileView>
        <MobileSite />
       </MobileView>
    </>
  );
}
