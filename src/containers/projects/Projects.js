import React, {useState, useEffect, useContext, Suspense, lazy} from "react";
import "./Project.scss";
import Button from "../../components/button/Button";
import {openSource, socialMediaLinks} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";
import Loading from "../../containers/loading/Loading";
export default function Projects() {
  const GithubRepoCard = lazy(() =>
    import("../../components/githubRepoCard/GithubRepoCard")
  );
  const FailedLoading = () => null;
  const renderLoader = () => <Loading />;
  const [repo, setrepo] = useState([]);
  // todo: remove useContex because is not supported
  const {isDark} = useContext(StyleContext);

  useEffect(() => {
    const getRepoData = () => {
      const username = openSource.githubUserName || "YayaGaye098";
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
      )
        .then(result => {
          if (result.ok) {
            return result.json();
          }
          throw result;
        })
        .then(repos => {
          const formatted = repos.map(r => ({
            node: {
              id: r.id,
              name: r.name,
              description: r.description || "Dépôt public GitHub",
              url: r.html_url,
              stargazers: {totalCount: r.stargazers_count || 0},
              forkCount: r.forks_count || 0,
              diskUsage: r.size || 0,
              primaryLanguage: r.language
                ? {name: r.language, color: "#8c43ce"}
                : null
            }
          }));
          setrepoFunction(formatted);
        })
        .catch(function (error) {
          console.error(
            `${error} (impossible de charger les dépôts GitHub publics)`
          );
          setrepoFunction("Error");
        });
    };
    getRepoData();
  }, []);

  function setrepoFunction(array) {
    setrepo(array);
  }
  if (
    !(typeof repo === "string" || repo instanceof String) &&
    openSource.display
  ) {
    return (
      <Suspense fallback={renderLoader()}>
        <div className="main" id="opensource">
          <h1 className="project-title">GitHub &amp; Open Source</h1>
          <p className={isDark ? "dark-mode subTitle" : "subTitle"} style={{marginBottom: "24px"}}>
            Dépôts publics récupérés en direct depuis{" "}
            <a
              href={socialMediaLinks.github}
              target="_blank"
              rel="noreferrer"
              style={{color: "#8c43ce", fontWeight: 600}}
            >
              github.com/{openSource.githubUserName || "YayaGaye098"}
            </a>
          </p>
          <div className="repo-cards-div-main">
            {repo.map((v, i) => {
              if (!v) {
                console.error(
                  `Github Object for repository number : ${i} is undefined`
                );
              }
              return (
                <GithubRepoCard repo={v} key={v.node.id} isDark={isDark} />
              );
            })}
          </div>
          <Button
            text={"Voir mon profil GitHub"}
            className="project-button"
            href={socialMediaLinks.github}
            newTab={true}
          />
        </div>
      </Suspense>
    );
  } else {
    return <FailedLoading />;
  }
}
