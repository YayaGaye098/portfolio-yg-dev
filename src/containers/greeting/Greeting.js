import React, {useContext} from "react";
import {Fade} from "react-reveal";
import emoji from "react-easy-emoji";
import "./Greeting.scss";
import landingPerson from "../../assets/lottie/landingPerson";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import {illustration, greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const {isDark} = useContext(StyleContext);
  if (!greeting.displayGreeting) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <p
                className={
                  isDark
                    ? "dark-mode greeting-role-badge"
                    : "greeting-role-badge"
                }
                style={{
                  color: "#8c43ce",
                  fontWeight: 600,
                  fontSize: "1.05rem",
                  marginBottom: "8px",
                  letterSpacing: "0.5px"
                }}
              >
                {greeting.role} · {greeting.location}
              </p>
              <h1
                className={isDark ? "dark-mode greeting-text" : "greeting-text"}
              >
                {" "}
                {greeting.title}{" "}
                <span className="wave-emoji">{emoji("👋")}</span>
              </h1>
              <p
                className={
                  isDark
                    ? "dark-mode greeting-text-p"
                    : "greeting-text-p subTitle"
                }
              >
                {greeting.subTitle}
              </p>
              {greeting.objective && (
                <p
                  className={
                    isDark
                      ? "dark-mode greeting-text-p"
                      : "greeting-text-p subTitle"
                  }
                  style={{fontSize: "1.05rem", opacity: 0.9, marginTop: "10px"}}
                >
                  {greeting.objective}
                </p>
              )}
              <div id="resume" className="empty-div"></div>
              <SocialMedia />
              <div className="button-greeting-div">
                <Button text="Me contacter" href="#contact" />
                <Button text="Voir mes projets" href="#projects" />
                {greeting.resumeLink && (
                  <a
                    href={`${process.env.PUBLIC_URL}${greeting.resumeLink}`}
                    download="CV_Yaya_Gaye.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="download-link-button"
                  >
                    <Button text="Télécharger mon CV" />
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="greeting-image-div" style={{display: "flex", justifyContent: "center", alignItems: "center"}}>
            {greeting.profileImage ? (
              <img
                alt="Yaya Gaye"
                src={greeting.profileImage}
                style={{
                  width: "340px",
                  maxWidth: "100%",
                  height: "auto",
                  borderRadius: "24px",
                  objectFit: "cover",
                  boxShadow: "0 20px 40px rgba(85, 25, 139, 0.25)",
                  border: "4px solid #8c43ce"
                }}
              />
            ) : illustration.animated ? (
              <DisplayLottie animationData={landingPerson} />
            ) : (
              <img
                alt="developer illustration"
                src={require("../../assets/images/manOnTable.svg")}
              ></img>
            )}
          </div>
        </div>
      </div>
    </Fade>
  );
}
