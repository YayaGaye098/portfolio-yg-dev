/* Configuration personnelle du portfolio de Yaya Gaye (YG.dev) */

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";
import profilePhoto from "./assets/images/yaya-gaye.jpg";
import ugbLogo from "./assets/images/ugbLogo.png";
import yeggleLogo from "./assets/images/yeggleLogo.png";
import flstmLogo from "./assets/images/flstmLogo.svg";
import churnLogo from "./assets/images/churnLogo.svg";
import jokkoLogo from "./assets/images/jokkoLogo.svg";
import brainfinLogo from "./assets/images/brainfinLogo.svg";
import aventurierLogo from "./assets/images/aventurierLogo.svg";

// Splash Screen
const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 1800
};

// Illustration
const illustration = {
  animated: true
};

// Section Accueil / Hero
const greeting = {
  username: "YG.dev",
  fullName: "Yaya Gaye",
  role: "Software Engineer | AI & Data Engineering | Full-Stack Development | MSc in Data Management & Software Engineering – UGB",
  location: "Dakar, Sénégal",
  profileImage: profilePhoto,
  title: "Bonjour, je suis Yaya Gaye",
  subTitle:
    "Je suis développeur Full-Stack et passionné par la Data Science et l'intelligence artificielle. Je conçois et développe des applications web, des API, des solutions de gestion de données et des modèles d'intelligence artificielle pour répondre à des problématiques concrètes.",
  objective:
    "Mon objectif est de mettre la technologie au service de l'innovation en développant des solutions performantes, évolutives et utiles.",
  resumeLink: "/CV_Yaya_Gaye.pdf",
  displayGreeting: true
};

// Réseaux sociaux
const socialMediaLinks = {
  github: "https://github.com/YayaGaye098",
  linkedin: "https://www.linkedin.com/in/yaya-gaye-7a8132344",
  gmail: "gaye.yaya@ugb.edu.sn",
  instagram: "https://www.instagram.com/iam_yaya_gaye",
  display: true
};

// Compétences techniques organisées par catégories (sans pourcentages arbitraires)
const skillsSection = {
  title: "Compétences Techniques",
  subTitle:
    "DÉVELOPPEMENT FULL-STACK, DATA ENGINEERING, BUSINESS INTELLIGENCE & INTELLIGENCE ARTIFICIELLE",
  skills: [
    emoji(
      "⚡ Conception d'applications web complètes et d'API REST sécurisées (Angular, React, FastAPI, Spring Boot, JHipster, Laravel)"
    ),
    emoji(
      "⚡ Ingénierie des données, ETL et tableaux de bord décisionnels (SQL, PostgreSQL, Talend, Power BI, Tableau)"
    ),
    emoji(
      "⚡ Modélisation Deep Learning, séries temporelles (LSTM fractionnaire), Machine Learning et systèmes RAG (PyTorch, Scikit-learn)"
    ),
    emoji(
      "⚡ Conteneurisation, automatisation CI/CD et déploiement continu (Docker, GitHub Actions, Git, Vercel, Linux)"
    )
  ],
  skillCategories: [
    {
      category: "Frontend",
      icon: "fas fa-laptop-code",
      items: [
        {name: "Angular", icon: "fab fa-angular"},
        {name: "React", icon: "fab fa-react"},
        {name: "JavaScript", icon: "fab fa-js"},
        {name: "TypeScript", icon: "fas fa-code"},
        {name: "HTML5", icon: "fab fa-html5"},
        {name: "CSS3", icon: "fab fa-css3-alt"},
        {name: "Bootstrap", icon: "fab fa-bootstrap"}
      ]
    },
    {
      category: "Backend",
      icon: "fas fa-server",
      items: [
        {name: "Python", icon: "fab fa-python"},
        {name: "FastAPI", icon: "fas fa-bolt"},
        {name: "Flask", icon: "fas fa-flask"},
        {name: "Django", icon: "fas fa-layer-group"},
        {name: "Java", icon: "fab fa-java"},
        {name: "Spring Boot", icon: "fas fa-leaf"},
        {name: "JHipster", icon: "fas fa-rocket"},
        {name: "Laravel", icon: "fab fa-laravel"},
        {name: "API REST", icon: "fas fa-exchange-alt"},
        {name: "JWT", icon: "fas fa-key"}
      ]
    },
    {
      category: "Data Engineering & BI",
      icon: "fas fa-database",
      items: [
        {name: "SQL", icon: "fas fa-database"},
        {name: "MySQL", icon: "fas fa-table"},
        {name: "PostgreSQL", icon: "fas fa-server"},
        {name: "Talend ETL", icon: "fas fa-project-diagram"},
        {name: "Power BI", icon: "fas fa-chart-bar"},
        {name: "Tableau", icon: "fas fa-chart-pie"},
        {name: "Modélisation des données", icon: "fas fa-sitemap"},
        {name: "Data Analysis", icon: "fas fa-chart-line"}
      ]
    },
    {
      category: "Intelligence Artificielle & ML",
      icon: "fas fa-brain",
      items: [
        {name: "Python", icon: "fab fa-python"},
        {name: "PyTorch", icon: "fas fa-fire"},
        {name: "Scikit-learn", icon: "fas fa-cogs"},
        {name: "Deep Learning", icon: "fas fa-network-wired"},
        {name: "Machine Learning", icon: "fas fa-robot"},
        {name: "LSTM", icon: "fas fa-wave-square"},
        {name: "RAG", icon: "fas fa-search-plus"},
        {name: "NLP", icon: "fas fa-language"},
        {name: "Séries temporelles", icon: "fas fa-clock"}
      ]
    },
    {
      category: "DevOps, CI/CD & Outils",
      icon: "fas fa-infinity",
      items: [
        {name: "CI/CD", icon: "fas fa-infinity"},
        {name: "GitHub Actions", icon: "fab fa-github"},
        {name: "Docker", icon: "fab fa-docker"},
        {name: "Git", icon: "fab fa-git-alt"},
        {name: "GitHub", icon: "fab fa-github"},
        {name: "Vercel", icon: "fas fa-cloud-upload-alt"},
        {name: "Linux", icon: "fab fa-linux"},
        {name: "VS Code", icon: "fas fa-code"},
        {name: "Postman", icon: "fas fa-paper-plane"},
        {name: "Jupyter Notebook", icon: "fas fa-book-open"},
        {name: "Google Colab", icon: "fas fa-cloud"}
      ]
    }
  ],
  softwareSkills: [
    {skillName: "Angular", fontAwesomeClassname: "fab fa-angular"},
    {skillName: "React", fontAwesomeClassname: "fab fa-react"},
    {skillName: "Python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "Java", fontAwesomeClassname: "fab fa-java"},
    {skillName: "JHipster", fontAwesomeClassname: "fas fa-rocket"},
    {skillName: "Laravel", fontAwesomeClassname: "fab fa-laravel"},
    {skillName: "JavaScript", fontAwesomeClassname: "fab fa-js"},
    {skillName: "SQL", fontAwesomeClassname: "fas fa-database"},
    {skillName: "Docker", fontAwesomeClassname: "fab fa-docker"},
    {skillName: "CI/CD", fontAwesomeClassname: "fas fa-infinity"},
    {skillName: "Git", fontAwesomeClassname: "fab fa-git-alt"}
  ],
  display: true
};

// Formation académique
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Université Gaston Berger de Saint-Louis (UGB)",
      logo: ugbLogo,
      subHeader: "Master 2 Gestion de Données et Ingénierie Logicielle (GDIL)",
      duration: "2024 – 2025",
      desc: "Spécialisation en génie logiciel, gestion avancée des données, Business Intelligence et intelligence artificielle.",
      descBullets: [
        "Mémoire de Master : Conception d'une Cellule LSTM Fractionnaire pour la prédiction de séquences temporelles bruitées (Mention Très Bien — 17/20)."
      ]
    },
    {
      schoolName: "Université Gaston Berger de Saint-Louis (UGB)",
      logo: ugbLogo,
      subHeader: "Master 1 Gestion de Données et Ingénierie Logicielle (GDIL)",
      duration: "2023 – 2024",
      desc: "Approfondissement en architecture logicielle, bases de données avancées, fouille de données et apprentissage automatique.",
      descBullets: []
    },
    {
      schoolName: "Université Gaston Berger de Saint-Louis (UGB)",
      logo: ugbLogo,
      subHeader: "Licence MIAGE / MASS – Méthodes Informatiques Appliquées à la Gestion",
      duration: "2022 – 2023",
      desc: "Double compétence en informatique, développement logiciel et gestion des organisations.",
      descBullets: []
    },
    {
      schoolName: "Groupe Scolaire Angela Davis",
      subHeader: "Baccalauréat Scientifique",
      duration: "2019",
      desc: "Formation scientifique générale.",
      descBullets: []
    }
  ]
};

// Désactivé pour éviter les pourcentages arbitraires
const techStack = {
  viewSkillBars: false,
  experience: [],
  displayCodersrank: false
};

// Expériences professionnelles
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Stagiaire – Département technique",
      company: "Multélec SA",
      date: "Septembre – Novembre 2026",
      desc: "Expérience dans un environnement professionnel lié aux projets techniques et aux systèmes d'information, avec une forte attention portée à la compréhension des besoins opérationnels et à la digitalisation des processus.",
      descBullets: [
        "Reporting et suivi des interventions techniques sur plusieurs sites.",
        "Appui aux équipes pour l'installation de systèmes de vidéosurveillance, notamment pour le projet lié aux Jeux Olympiques de la Jeunesse (JOJ).",
        "Collaboration avec des équipes télécoms et découverte des infrastructures et équipements Huawei."
      ]
    }
  ]
};

// GitHub / Open Source
const openSource = {
  showGithubProfile: "true",
  githubUserName: "YayaGaye098",
  display: true
};

// Projets réalisés
const bigProjects = {
  title: "Projets Réalisés",
  subtitle:
    "UNE SÉLECTION DE PROJETS EN INTELLIGENCE ARTIFICIELLE, DATA ENGINEERING ET DÉVELOPPEMENT FULL-STACK",
  projects: [
    {
      image: yeggleLogo,
      projectName: "YEGGLE – Signalement citoyen intelligent",
      projectDesc:
        "Plateforme de signalement citoyen assistée par intelligence artificielle (assistant Gorgui) permettant aux populations de signaler des problèmes urbains (déchets, fuites d'eau, éclairage public) par texte ou messages vocaux en français et en wolof, avec intégration WhatsApp, RAG et tableau de bord géographique. Technologies : Python, FastAPI, IA générative, RAG, WhatsApp API.",
      footerLink: [
        {
          name: "Voir la démonstration",
          url: "https://yeggle-indabax.onrender.com"
        }
      ]
    },
    {
      image: flstmLogo,
      projectName: "Fractional Deep Mobility (F-LSTM) – Mémoire de Master",
      projectDesc:
        "Conception d'une cellule LSTM à mémoire fractionnaire (Grünwald-Letnikov) avec apprentissage de l'ordre fractionnaire pour la prédiction de trajectoires GPS bruitées en zone urbaine (GeoLife, T-Drive, YJMob100K). Mémoire soutenu avec la mention Très Bien (17/20). Technologies : Python, PyTorch, Deep Learning, LSTM, Machine Learning, Google Colab.",
      footerLink: [
        {
          name: "Code sur GitHub",
          url: "https://github.com/YayaGaye098"
        }
      ]
    },
    {
      image: churnLogo,
      projectName: "Churn Senegal Telecom",
      projectDesc:
        "Solution complète de prédiction du désabonnement client dans les télécommunications : analyse et préparation des données, entraînement de modèles ML, suivi des expériences avec MLflow, API de prédiction FastAPI et dashboard Streamlit. Technologies : Python, Pandas, Scikit-learn, FastAPI, Streamlit, MLflow.",
      footerLink: [
        {
          name: "Voir sur GitHub",
          url: "https://github.com/YayaGaye098"
        }
      ]
    },
    {
      image: jokkoLogo,
      projectName: "JOKKO ERP",
      projectDesc:
        "Application de gestion destinée aux pharmacies et postes de santé permettant de centraliser les opérations quotidiennes et de faciliter le suivi des activités. Technologies : Laravel, PHP, MySQL, JavaScript.",
      footerLink: []
    },
    {
      image: brainfinLogo,
      projectName: "BrainFin BI",
      projectDesc:
        "Solution de Business Intelligence destinée aux PME pour l'importation de fichiers Excel/CSV, l'analyse financière, la visualisation des KPIs et l'intégration future d'un assistant intelligent basé sur le RAG. Technologies : Python, BI, SQL, RAG.",
      footerLink: []
    },
    {
      image: aventurierLogo,
      projectName: "Aventurier Blvck – Agence d'excursions",
      projectDesc:
        "Refonte d'un site PHP en application Angular + FastAPI pour une agence d'excursions et de séjours au Sénégal : site public, espace d'administration, blog, API REST sécurisée (JWT) et migration MySQL. Technologies : Angular, TypeScript, Python, FastAPI, MySQL.",
      footerLink: [
        {
          name: "Voir la démonstration",
          url: "https://aventurier-blvck.onrender.com"
        }
      ]
    }
  ],
  display: true
};

// Certifications et Réalisations
const achievementSection = {
  title: emoji("Certifications & Réalisations 🏆"),
  subtitle:
    "DISTINCTIONS ACADÉMIQUES, PARTICIPATIONS ET CERTIFICATIONS EN INTELLIGENCE ARTIFICIELLE",
  achievementsCards: [
    {
      title: "IndabaX Sénégal 2026",
      subtitle:
        "Certificat de participation à IndabaX Sénégal (18 et 19 décembre 2026). Participation aux activités et réflexions autour de l'intelligence artificielle et de l'innovation technologique.",
      badge: "Certificat de participation",
      date: "18–19 Décembre 2026",
      pdfUrl: "", // Emplacement prêt pour ajouter le lien vers le certificat PDF
      footerLink: []
    },
    {
      title: "Mémoire de Master 2 – Mention Très Bien (17/20)",
      subtitle:
        "Soutenance du mémoire « Conception d'une Cellule LSTM Fractionnaire pour la Prédiction de Séquences Temporelles Bruitées : Cas des trajectoires d'unités mobiles en zone urbaine » à l'UGB.",
      badge: "Distinction Académique",
      date: "Master 2 GDIL — UGB",
      pdfUrl: "", // Emplacement prêt pour ajouter le lien vers le mémoire PDF
      footerLink: []
    }
  ],
  display: true
};

// Sections du template non utilisées désactivées
const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

const talkSection = {
  title: "Talks",
  subtitle: "",
  talks: [],
  display: false
};

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "",
  podcast: [],
  display: false
};

const resumeSection = {
  title: "CV",
  subtitle: "Télécharger mon CV",
  display: false
};

const contactInfo = {
  title: emoji("Contact 📬"),
  subtitle:
    "Vous avez un projet, une opportunité de collaboration ou un poste en Développement Full-Stack, Data Engineering ou IA ? Discutons-en !",
  number: "+221 77 238 34 20",
  email_address: "gaye.yaya@ugb.edu.sn",
  location: "Dakar, Sénégal"
};

const twitterDetails = {
  userName: "",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
