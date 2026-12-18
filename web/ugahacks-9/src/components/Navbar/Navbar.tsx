import type { ReactElement } from "react";
import styles from "../../styles/Navbar.module.css";

import {
  BsFacebook,
  BsGithub,
  BsTwitter,
  BsInstagram,
  BsGlobe,
} from "react-icons/bs/index.js";

interface NavLinkProps {
  href: string;
  name: string;
  target?: string;
  pathname: string;
}

interface NavReactIconProps {
  image: ReactElement;
  href: string;
}

const NavLink = (props: NavLinkProps) => {
  const isActive = props.pathname === props.href;
  return (
    <a
      className={isActive ? styles.activeLink : styles.navLink}
      href={props.href}
      aria-current={isActive ? "page" : undefined}
      target={props.target}
    >
      {props.name}
    </a>
  );
};

const NavIcon = (props: NavReactIconProps) => {
  return (
    <a className={styles.social_icon} href={props.href}>
      {props.image}
    </a>
  );
};

function Navbar({ pathname }: { pathname: string }) {
  return (
    <div className={styles.navbar}>
      <div className={styles.left}>
        <a href={"/"}>
          <img
            src="/icons/byteIcon.png"
            alt="byte"
            className={styles.icon}
            width={48}
            height={50}
          />
        </a>
        <NavLink pathname={pathname} href={"/about"} name={"About"} />
        <NavLink pathname={pathname} href={"/faq"} name={"FAQ"} />
        <NavLink pathname={pathname} href={"/team"} name={"Our Team"} />
        <NavLink pathname={pathname} href={"/sponsors"} name={"Sponsors"} />
      </div>
      <div className={styles.middle}>
        <img
          src="/logo.png"
          alt="ugahacks 9 logo"
          className={styles.logo}
          //   width={100}
          //   height={40}
        />
      </div>
      <div className={styles.right}>
        <NavIcon
          href={"https://www.instagram.com/ugahacks/?hl=en"}
          image={<BsInstagram size={25} />}
        />
        <NavIcon
          href={"https://twitter.com/ugahacks?lang=en"}
          image={<BsTwitter size={25} />}
        />

        <NavIcon
          href={"https://github.com/ugahacks"}
          image={<BsGithub size={25} />}
        />
        <NavIcon
          href={"https://www.facebook.com/ugahacks/"}
          image={<BsFacebook size={25} />}
        />
        <NavIcon href={"https://ugahacks.com/"} image={<BsGlobe size={25} />} />
      </div>
      <a
        id="mlh-trust-badge"
        className="mlh_banner"
        href="https://mlh.io/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2024-season&utm_content=white"
        target="_blank"
        rel="noreferrer"
      >
        <img
          src="https://s3.amazonaws.com/logged-assets/trust-badge/2024/mlh-trust-badge-2024-white.svg"
          alt="Major League Hacking 2024 Hackathon Season"
          style={{ width: 100 }}
        />
      </a>
    </div>
  );
}

export default Navbar;
