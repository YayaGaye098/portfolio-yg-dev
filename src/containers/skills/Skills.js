import React, {useContext} from "react";
import "./Skills.scss";
import SoftwareSkill from "../../components/softwareSkills/SoftwareSkill";
import {illustration, skillsSection} from "../../portfolio";
import {Fade} from "react-reveal";
import codingPerson from "../../assets/lottie/codingPerson";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import StyleContext from "../../contexts/StyleContext";

export default function Skills() {
  const {isDark} = useContext(StyleContext);
  if (!skillsSection.display) {
    return null;
  }
  return (
    <div className={isDark ? "dark-mode main" : "main"} id="skills">
      <div className="skills-main-div">
        <Fade left duration={1000}>
          <div className="skills-image-div">
            {illustration.animated ? (
              <DisplayLottie animationData={codingPerson} />
            ) : (
              <img
                alt="Man Working"
                src={require("../../assets/images/developerActivity.svg")}
              ></img>
            )}
          </div>
        </Fade>
        <Fade right duration={1000}>
          <div className="skills-text-div">
            <h1
              className={isDark ? "dark-mode skills-heading" : "skills-heading"}
            >
              {skillsSection.title}{" "}
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle skills-text-subtitle"
                  : "subTitle skills-text-subtitle"
              }
            >
              {skillsSection.subTitle}
            </p>
            <SoftwareSkill />
            <div>
              {skillsSection.skills.map((skills, i) => {
                return (
                  <p
                    key={i}
                    className={
                      isDark
                        ? "dark-mode subTitle skills-text"
                        : "subTitle skills-text"
                    }
                  >
                    {skills}
                  </p>
                );
              })}
            </div>
          </div>
        </Fade>
      </div>
      {skillsSection.skillCategories && (
        <Fade bottom duration={1000} distance="20px">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
              marginTop: "32px"
            }}
          >
            {skillsSection.skillCategories.map((cat, idx) => (
              <div
                key={idx}
                style={{
                  background: isDark ? "#1e2233" : "#f8f9fc",
                  border: isDark ? "1px solid #2e344e" : "1px solid #e6e8f0",
                  borderRadius: "14px",
                  padding: "20px",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.06)"
                }}
              >
                <h3
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: 0,
                    marginBottom: "14px",
                    fontSize: "1.15rem",
                    color: isDark ? "#ffffff" : "#222222"
                  }}
                >
                  <i className={cat.icon} style={{color: "#8c43ce"}}></i>
                  {cat.category}
                </h3>
                <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
                  {cat.items.map((item, j) => (
                    <span
                      key={j}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "6px 11px",
                        borderRadius: "999px",
                        fontSize: "0.85rem",
                        fontWeight: 500,
                        background: isDark ? "#2a2f45" : "#ffffff",
                        color: isDark ? "#e2e8f0" : "#333333",
                        border: isDark
                          ? "1px solid #3c425e"
                          : "1px solid #dfe3ec"
                      }}
                    >
                      <i className={item.icon} style={{color: "#8c43ce"}}></i>
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Fade>
      )}
    </div>
  );
}
