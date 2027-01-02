import React, {useContext, useState} from "react";
import "./StartupProjects.scss";
import {bigProjects} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

const MAX_DESC_LENGTH = 140;

export default function StartupProject() {
  const [expanded, setExpanded] = useState({});

  function toggleExpand(index) {
    setExpanded(prev => ({...prev, [index]: !prev[index]}));
  }

  function openUrlInNewTab(url) {
    if (!url) {
      return;
    }
    var win = window.open(url, "_blank");
    win.focus();
  }

  const {isDark} = useContext(StyleContext);
  if (!bigProjects.display) {
    return null;
  }
  return (
    <div className="main" id="projects">
      <div>
          <h1 className="skills-heading">{bigProjects.title}</h1>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>

          <div className="projects-container">
            {bigProjects.projects.map((project, i) => {
              return (
                <div
                  key={i}
                  className={
                    isDark
                      ? "dark-mode project-card project-card-dark"
                      : "project-card project-card-light"
                  }
                >
                  {project.image ? (
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.projectName}
                        className="card-image"
                      ></img>
                    </div>
                  ) : null}
                  <div className="project-detail">
                    <h5
                      className={isDark ? "dark-mode card-title" : "card-title"}
                    >
                      {project.projectName}
                    </h5>
                    <p
                      className={
                        isDark ? "dark-mode card-subtitle" : "card-subtitle"
                      }
                    >
                      {(() => {
                        const text = project.projectDesc || "";
                        const isLong = text.length > MAX_DESC_LENGTH;
                        const isOpen = !!expanded[i];
                        if (!isLong) return text;
                        const shortText =
                          text.slice(0, MAX_DESC_LENGTH).replace(/\s+\S*$/, "") +
                          "... ";
                        return (
                          <>
                            {isOpen ? text + " " : shortText}
                            <button
                              type="button"
                              onClick={() => toggleExpand(i)}
                              style={{
                                background: "none",
                                border: "none",
                                padding: 0,
                                color: "#8c43ce",
                                fontWeight: 600,
                                cursor: "pointer",
                                fontSize: "inherit",
                                textDecoration: "underline"
                              }}
                            >
                              {isOpen ? "Réduire" : "Lire la suite"}
                            </button>
                          </>
                        );
                      })()}
                    </p>
                    {project.footerLink ? (
                      <div className="project-card-footer">
                        {project.footerLink.map((link, i) => {
                          return (
                            <span
                              key={i}
                              className={
                                isDark ? "dark-mode project-tag" : "project-tag"
                              }
                              onClick={() => openUrlInNewTab(link.url)}
                            >
                              {link.name}
                            </span>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
  );
}
