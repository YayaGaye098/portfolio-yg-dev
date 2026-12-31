import React, {useContext} from "react";
import "./Footer.scss";
import {Fade} from "react-reveal";
import emoji from "react-easy-emoji";
import StyleContext from "../../contexts/StyleContext";

export default function Footer() {
  const {isDark} = useContext(StyleContext);
  return (
    <Fade bottom duration={1000} distance="5px">
      <div className="footer-div">
        <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
          {emoji("© " + new Date().getFullYear() + " YG.dev — Yaya Gaye · Full-Stack Developer & Data AI Engineer")}
        </p>
        <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
          Dakar, Sénégal ·{" "}
          <a
            href="https://github.com/YayaGaye098"
            target="_blank"
            rel="noreferrer"
          >
            GitHub @YayaGaye098
          </a>
        </p>
      </div>
    </Fade>
  );
}
