'use strict';

/* ══════════════════════════════════════════════════
   DATA — Skills, Projects, Experience, Contacts
══════════════════════════════════════════════════ */

const SKILL_ICONS = {
  "Python": "https://cdn.simpleicons.org/python/3776AB",
  "Pandas": "https://cdn.simpleicons.org/pandas/150458",
  "NumPy": "https://cdn.simpleicons.org/numpy/013243",
  "SQL": "https://cdn.simpleicons.org/postgresql/4169E1",
  "Scikit-Learn": "https://cdn.simpleicons.org/scikitlearn/F7931E",
  "NLTK": "assets/icons/nltk.png",
  "Hugging Face": "https://cdn.simpleicons.org/huggingface/FFD21E",
  "Django": "https://cdn.simpleicons.org/django/092E20",
  "FastAPI": "https://cdn.simpleicons.org/fastapi/009688",
  "Vanilla JS": "https://cdn.simpleicons.org/javascript/F7DF1E",
  "HTML5/CSS3": "https://cdn.simpleicons.org/html5/E34F26",
  "Streamlit": "https://cdn.simpleicons.org/streamlit/FF4B4B",
  "Git": "https://cdn.simpleicons.org/git/F05032",
  "GitHub": "https://cdn.simpleicons.org/github/E6EDF3",
  "VS Code": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg",
  "PyCharm": "https://cdn.simpleicons.org/pycharm/21D789",
  "Cursor": "https://cdn.simpleicons.org/cursor/FFFFFF",
  "Jupyter Notebook": "https://cdn.simpleicons.org/jupyter/F37626",
  "Docker": "https://cdn.simpleicons.org/docker/2496ED"
};

const SKILLS = {
  "Core ML & Data": {
    color: "var(--yellow)",
    icon: "https://cdn.simpleicons.org/python/3776AB",
    items: ["Python", "Pandas", "NumPy", "SQL"]
  },
  "Frameworks & NLP": {
    color: "var(--accent)",
    icon: "https://cdn.simpleicons.org/huggingface/FFD21E",
    items: ["Scikit-Learn", "NLTK", "Hugging Face"]
  },
  "Backend & Web": {
    color: "var(--accent3)",
    icon: "https://cdn.simpleicons.org/django/092E20",
    items: ["Django", "FastAPI", "Vanilla JS", "HTML5/CSS3"]
  },
  "Deployment & Tools": {
    color: "#a855f7",
    icon: "https://cdn.simpleicons.org/docker/2496ED",
    items: ["Streamlit", "Git", "GitHub", "PyCharm", "VS Code", "Cursor", "Jupyter Notebook", "Docker"]
  }
};

const PROJECTS = [
  {
    id: 1,
    title: "Movie Recommendation System",
    sub: "NLP-Powered Content Recommender",
    cat: "AI / NLP",
    tag: "NLP",
    color: "#00f5d4",
    icon: "🎬",
    desc: "Content-based recommender driven by NLP over TMDB 5000 metadata — preprocesses overview, cast, crew, genres, and keywords into unified text tags, tokenizes with NLTK, vectorizes via CountVectorizer, and surfaces top-5 similar titles through cosine similarity. Streamlit frontend fetches live TMDB posters; Dockerized and deployed on Hugging Face Spaces.",
    tech: ["Python", "NLTK", "Scikit-Learn", "Pandas", "Streamlit", "Docker"],
    link: "https://murtazax-movie-recommendation-system.hf.space",
    type: "live"
  }
];

// const EXP = [
//   {
//     company: "DATICS-AI", role: "Software & AI Intern", period: "July – August 2025", color: "var(--accent)",
//     desc: "Developed responsive web applications and integrated full-stack components at an AI-driven data analytics company.", num: "01"
//   },
//   {
//     company: "FAST NUCES", role: "Teaching & Lab Assistant", period: "Aug 2024 – Jun 2025", color: "var(--accent3)",
//     desc: "Teaching Assistant for OOP and Lab Assistant for Data Structures — supporting students in theoretical and practical implementation.", num: "02"
//   },
// ];

const CONTACTS = [
  { 
    label: "Email", 
    value: "murtaza.habibian@gmail.com", 
    href: "mailto:murtaza.habibian@gmail.com", 
    color: "#EA4335", // Gmail red
    icon: "https://mailmeteor.com/logos/assets/PNG/Gmail_Logo_512px.png" 
  },
  { 
    label: "LinkedIn", 
    value: "/in/murtaza-hussain-/", 
    href: "https://www.linkedin.com/in/murtaza-hussain-/", 
    color: "#0A66C2", // LinkedIn blue
    icon: "https://openvisualfx.com/wp-content/uploads/2019/10/linkedin-icon-logo-png-transparent.png" 
  },
  { 
    label: "WhatsApp", 
    value: "+92 332-3328714", 
    href: "https://wa.me/923323328714", 
    color: "#25D366", // WhatsApp green
    icon: "https://cdn.simpleicons.org/whatsapp/25D366"
  },
  { 
    label: "GitHub", 
    value: "/github/xMurtazax", 
    href: "https://github.com/xMurtazax", 
    color: "#E6EDF3", // GitHub light (dark-mode UI)
    icon: "https://cdn.simpleicons.org/github/E6EDF3"
  },
  { 
    label: "Location", 
    value: "Karachi, Pakistan", 
    href: null, 
    color: "#34A853", // Google Maps green
    icon: "https://cdn.simpleicons.org/googlemaps/34A853"
  }
];