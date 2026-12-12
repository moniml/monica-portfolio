/* =========================================================
   Monica M. — Portfolio Script
   Vanilla JS: no frameworks, no build step.
   Edit the data objects below to update content.
   ========================================================= */

/* ---------------------------------------------------------
   1. DATA — edit these to personalize the site
   --------------------------------------------------------- */

const SKILLS = [
  {
    title: "01. Programming Languages",
    items: ["Python", "C", "SQL"],
  },
  {
    title: "02. Machine Learning & Deep Learning",
    items: ["Machine Learning", "Deep Learning", "Scikit-learn", "NLP", "Computer Vision", "YOLOv8", "Sentiment Analysis"],
  },
  {
    title: "03. Generative AI & Agentic AI",
    items: ["LLMs", "RAG", "Agentic AI", "AI Agents", "Prompt Engineering", "Hugging Face", "ChromaDB", "Sentence Transformers", "Whisper"],
  },
  {
    title: "04. Data Processing & Visualization",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Cleaning", "Data Preprocessing", "Data Analysis"],
  },
  {
    title: "05. Data Labeling & Computer Vision Tools",
    items: ["LabelMe", "Image Annotation", "Data Labeling", "YOLOv8"],
  },
  {
    title: "06. Development",
    items: ["HTML", "CSS", "JavaScript", "FastAPI", "Node.js"],
  },
  {
    title: "07. Workflow Automation",
    items: ["n8n", "Zapier", "Make", "API Integration"],
  },
  {
    title: "08. AI Assistants & Developer Tools",
    items: ["ChatGPT", "Claude", "Gemini", "Perplexity", "Git", "GitHub", "Figma", "Canva"],
  },
];

const PROJECTS = [
  {
    title: "AI Exam Proctoring System",
    tag: "Computer Vision",
    desc: "An AI-powered online examination monitoring system using computer vision to flag suspicious activity such as phone usage, multiple faces, and cheating behaviour in real time.",
    tech: ["Python", "Flask", "OpenCV", "YOLO"],
    github: "https://github.com/moniml",
    demo: "#",
  },
  {
    title: "AI Powered Recipe Cart",
    tag: "NLP",
    desc: "A text and voice-based recipe search platform offering ingredient discovery, nutrition information and ingredient alternatives, built with Python and NLP.",
    tech: ["Python", "NLP", "Flask"],
    github: "https://github.com/moniml",
    demo: "#",
  },
  {
    title: "LinkedIn HR Detail Fetcher",
    tag: "Automation",
    desc: "An agentic AI workflow that automates LinkedIn HR profile discovery and information retrieval, cutting down hours of manual sourcing work.",
    tech: ["n8n", "AI Agents", "LinkedIn Automation"],
    github: null,
    demo: "#",
  },
  {
    title: "Parking Lot Assault & Violation Prediction",
    tag: "Computer Vision",
    desc: "A YOLOv8-based computer vision project focused on identifying suspicious activity and parking violations from surveillance footage.",
    tech: ["YOLOv8", "OpenCV", "Deep Learning"],
    github: "https://github.com/moniml",
    demo: "#",
  },
  {
    title: "Social Media Addiction Risk Prediction",
    tag: "Machine Learning",
    desc: "A machine learning model that predicts an individual's risk of social media addiction using behavioral data.",
    tech: ["Python", "Scikit-learn", "Random Forest"],
    github: "https://github.com/moniml/social-media-addiction",
    demo: "#",
  },
  {
    title: "Videxa — AI Video Question Answering System",
    tag: "Generative AI",
    desc: "An AI video and document question-answering system that lets users ask natural-language questions about uploaded videos, powered by transcript embeddings and semantic search.",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "Whisper", "Sentence Transformers", "FastAPI", "ChromaDB"],
    github: "https://github.com/moniml/videxa",
    demo: "#",
  },
  {
    title: "AI Blog Automation",
    tag: "Automation",
    desc: "Developed during my internship experience: an n8n-based AI workflow for daily blog content generation and publishing.",
    tech: ["n8n", "LLM APIs", "Automation"],
    github: null,
    demo: "#",
  },
  {
    title: "Hugging Face Sentiment Analysis Bot",
    tag: "Machine Learning",
    desc: "A web application that classifies user-entered text as positive or negative using Hugging Face transformer models.",
    tech: ["Python", "Flask", "Hugging Face Transformers"],
    github: "https://github.com/moniml/text-summarizer",
    demo: "#",
  },
];

const CERTIFICATIONS = [
  {
    title: "Introduction to Generative AI and Agents",
    issuer: "Microsoft Learn",
    image: "assets/images/certificates/microsoft-generative-ai-agents.jpg",
  },
  {
    title: "Artificial Intelligence Foundations: Machine Learning",
    issuer: "LinkedIn Learning",
    image: "assets/images/certificates/linkedin-machine-learning.jpg",
  },
  {
    title: "Prompt Engineering: How to Talk to the AIs",
    issuer: "LinkedIn Learning",
    image: "assets/images/certificates/linkedin-prompt-engineering.jpg",
  },
  {
    title: "Natural Language Processing Workshop",
    issuer: "Coimbatore Institute of Engineering",
  },
  {
    title: "Adobe University Hackathon",
    issuer: "Adobe and Unstop",
    image: "assets/images/certificates/adobe-university-hackathon.jpg",
  },
  {
    title: "Agentic AI Day",
    issuer: "Google Cloud and Hack2Skill",
    image: "assets/images/certificates/google-cloud-agentic-ai-day.jpg",
  },
  {
    title: "Freshers' Party Night Edition",
    issuer: "Google Student Ambassador Program",
    image: "assets/images/certificates/freshers-party-participation.jpg",
  },
];

/* ---------------------------------------------------------
   2. RENDERING — builds skills, projects & cert cards from data
   --------------------------------------------------------- */

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  grid.innerHTML = SKILLS.map(
    (group) => `
      <div class="skill-card reveal">
        <h3>${escapeHtml(group.title)}</h3>
        <div class="skill-card__tags">
          ${group.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>`
  ).join("");
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(
    (p) => `
      <article class="project-card reveal">
        <span class="project-card__tag">${escapeHtml(p.tag)}</span>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="project-card__desc">${escapeHtml(p.desc)}</p>
        <div class="project-card__tech">
          ${p.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-card__actions">
          ${p.github ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noreferrer">GitHub</a>` : ""}
          <a href="${escapeHtml(p.demo)}" class="is-primary" target="_blank" rel="noreferrer">Live Demo</a>
        </div>
      </article>`
  ).join("");
}

function renderCertifications() {
  const grid = document.getElementById("certGrid");
  if (!grid) return;
  grid.innerHTML = CERTIFICATIONS.map(
    (c) => `
      <div class="cert-card reveal">
        ${c.image ? `<a class="cert-card__image-link" href="${escapeHtml(c.image)}" target="_blank" rel="noreferrer"><img class="cert-card__image" src="${escapeHtml(c.image)}" alt="${escapeHtml(c.title)} certificate" loading="lazy" /></a>` : ""}
        <span class="cert-card__icon">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <h4>${escapeHtml(c.title)}</h4>
        <p>${escapeHtml(c.issuer)}</p>
      </div>`
  ).join("");
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------------------------------------------------------
   3. INTERACTIONS
   --------------------------------------------------------- */

function setupMobileNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + "%";
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function setupBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  const toggleVisibility = () => btn.classList.toggle("visible", window.scrollY > 480);
  window.addEventListener("scroll", toggleVisibility, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  toggleVisibility();
}

function setupActiveNav() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active-link", link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   4. INIT
   --------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  renderProjects();
  renderCertifications();

  setupMobileNav();
  setupScrollProgress();
  setupBackToTop();
  setupActiveNav();
  setupScrollReveal(); // must run after dynamic content is in the DOM
});
