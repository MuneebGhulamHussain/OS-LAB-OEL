import { useEffect, useState } from "react";
import "./portfolioComp.css";

/* ---------- Content ---------- */

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Education" },
  { id: "contact", label: "Contact" },
];

const ROLES = [
  "Full-Stack Developer",
  "MERN Stack Engineer",
  "AI Integration with LangChain",
];

const SKILLS = [
  { group: "Languages", items: ["C++", "JavaScript"] },
  { group: "Frontend", items: ["React.js", "Next.js", "HTML", "CSS"] },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "Refresh Tokens",
      "MVC",
    ],
  },
  {
    group: "Databases",
    items: ["MongoDB", "SQL", "NoSQL", "Vector DB", "Data Modeling"],
  },
  {
    group: "AI",
    items: ["Agentic AI", "AI Integration", "LangChain", "LangGraph"],
  },
  {
    group: "DevOps",
    items: ["Docker", "Redis", "Nginx", "Load Balancer"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Postman", "Visual Studio", "Antigravity", "Copilot"],
  },
  {
    group: "Concepts",
    items: ["System Design", "DSA", "OOP", "Debugging", "Code Review"],
  },
];

const FEATURED = [
  {
    title: "State Agency System",
    tag: "MERN Stack",
    text: "A property platform with user authentication and profiles, listing discovery, and a real-time messaging system between users.",
    links: [
      { label: "Frontend", href: "https://github.com/MuneebGhulamHussain/State-Agency-Frontend" },
      { label: "Backend", href: "https://github.com/MuneebGhulamHussain/State-Agency-Backend" },
    ],
  },
  {
    title: "Mosque and Namaz Management System",
    tag: "MERN Stack, SQL",
    text: "Manages multiple mosques with their locations, administrators and imams. Handles daily Namaz timings, events, lectures and Quran classes, plus donation tracking, categories and reports.",
    links: [
      { label: "Source code", href: "https://github.com/MuneebGhulamHussain/Mosque-Management-system" },
    ],
  },
];

const CLONES = [
  { title: "Netflix Clone", href: "https://netflix-clone-td8p.vercel.app/" },
  { title: "Hiring Mine Clone", href: "https://hiring-mine-clone-lemon.vercel.app/" },
  { title: "A List A Part", href: "https://hackathon-2-eight-khaki.vercel.app/" },
  { title: "OLX Clone", href: "https://olx-clone-liard.vercel.app/" },
  { title: "Saylani Clone", href: "https://saylani-clone-tau.vercel.app/" },
  { title: "Upwork Clone", href: "https://upwork-sigma.vercel.app" },
];

const JOURNEY = [
  {
    when: "2024 – Present",
    title: "BS Computer Science",
    place: "Muhammad Ali Jinnah University, Karachi",
    text: "Currently in the 5th semester. Coursework includes Data Structures and Algorithms, Object-Oriented Programming and Database Systems.",
  },
  {
    when: "Jun 2026 – Aug 2026",
    title: "MERN Stack Bootcamp",
    place: "Saylani Mass IT Training, instructor Muhammad Sufiyan",
    text: "Full-stack web development. Reproduced and resolved bugs using severity classifications, and worked on real-life products as part of a team.",
  },
  {
    when: "Oct 2024 – Sep 2025",
    title: "Modern Web and Application Development",
    place: "Saylani Mass IT Training, instructor Jaffar Aman",
    text: "A year of structured training in modern web and application development.",
  },
];

const CONTACT = [
  { label: "Email", value: "muneeb.ghulamhussain1@gmail.com", href: "mailto:muneeb.ghulamhussain1@gmail.com" },
  { label: "Phone", value: "+92 329 2332650", href: "tel:+923292332650" },
  { label: "GitHub", value: "github.com/MuneebGhulamHussain", href: "https://github.com/MuneebGhulamHussain" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/muneeb-ghulam-hussain-5665543aa",
    href: "https://linkedin.com/in/muneeb-ghulam-hussain-5665543aa",
  },
];

/* ---------- Helpers ---------- */

const NAV_OFFSET = 72;
let activeScrollAnim = null;

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;

  const targetY = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - (id === "home" ? 0 : NAV_OFFSET - 1)
  );

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    window.scrollTo(0, targetY);
    return;
  }

  if (activeScrollAnim) {
    cancelAnimationFrame(activeScrollAnim);
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  // Scale duration subtly with scroll distance (between 550ms and 950ms)
  const duration = Math.min(950, Math.max(550, Math.abs(distance) * 0.45));
  let startTime = null;

  // Smooth cubic ease-in-out
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (currentTime) => {
    if (!startTime) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    window.scrollTo(0, startY + distance * easeInOutCubic(progress));

    if (progress < 1) {
      activeScrollAnim = requestAnimationFrame(step);
    } else {
      activeScrollAnim = null;
    }
  };

  activeScrollAnim = requestAnimationFrame(step);
}

function hostOf(url) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

/* ---------- Component ---------- */

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState("");

  // Which section is in view -> highlight nav link
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Scroll-reveal animation for text and cards
  useEffect(() => {
    const items = document.querySelectorAll(".pf-reveal");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  // Cancel programmatic scroll if user manually scrolls/touches
  useEffect(() => {
    const cancelScroll = () => {
      if (activeScrollAnim) {
        cancelAnimationFrame(activeScrollAnim);
        activeScrollAnim = null;
      }
    };
    window.addEventListener("wheel", cancelScroll, { passive: true });
    window.addEventListener("touchstart", cancelScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", cancelScroll);
      window.removeEventListener("touchstart", cancelScroll);
    };
  }, []);

  // Navbar background after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Typing effect for the hero role line
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(ROLES[0]);
      return;
    }
    const full = ROLES[roleIndex];
    let i = 0;
    let timer;
    const type = () => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i < full.length) {
        timer = setTimeout(type, 55);
      } else {
        timer = setTimeout(erase, 1800);
      }
    };
    const erase = () => {
      i -= 1;
      setTyped(full.slice(0, Math.max(i, 0)));
      if (i > 0) {
        timer = setTimeout(erase, 28);
      } else {
        setRoleIndex((r) => (r + 1) % ROLES.length);
      }
    };
    timer = setTimeout(type, 400);
    return () => clearTimeout(timer);
  }, [roleIndex]);

  // Close the mobile menu on Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <div className="pf">
      <a className="pf-skip" href="#about" onClick={go("about")}>
        Skip to content
      </a>

      {/* ---------- Navbar ---------- */}
      <header className={`navbarContainer pf-nav ${scrolled || menuOpen ? "is-solid" : ""}`}>
        <div className="pf-nav__inner">
          <a href="#home" className="pf-logo" onClick={go("home")} aria-label="Go to top">
           <span></span>
          </a>

          <button
            className={`pf-burger ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="pf-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav id="pf-menu" className={`pf-menu ${menuOpen ? "is-open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={go(n.id)}
                className={active === n.id ? "is-active" : ""}
                aria-current={active === n.id ? "true" : undefined}
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* ---------- Home ---------- */}
        <section id="home" className="pf-hero">
          <div className="pf-wrap pf-hero__inner">
            <p className="pf-hero__hello pf-hero-in" style={{ "--d": "0.05s" }}>
              Hi, I&apos;m
            </p>
            <h1 className="pf-hero__name pf-hero-in" style={{ "--d": "0.15s" }}>
              <span>Muneeb</span>
              <span>Ghulam Hussain</span>
            </h1>
            <span className="pf-hero__rule" aria-hidden="true" />
            <p className="pf-hero__role pf-hero-in" style={{ "--d": "0.3s" }} aria-label={ROLES[roleIndex]}>
              <span aria-hidden="true">{typed}</span>
              <i className="pf-caret" aria-hidden="true" />
            </p>
            <p className="pf-hero__lead pf-hero-in" style={{ "--d": "0.4s" }}>
              I build full-stack web apps with the MERN stack and add AI to them
              with LangChain and LangGraph. Based in Karachi, Pakistan.
            </p>
            <div className="pf-hero__actions pf-hero-in" style={{ "--d": "0.5s" }}>
              <a href="#projects" className="pf-btn pf-btn--primary" onClick={go("projects")}>
                View my projects
              </a>
              <a href="#contact" className="pf-btn pf-btn--ghost" onClick={go("contact")}>
                Get in touch
              </a>
            </div>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="pf-section">
          <div className="pf-wrap pf-about">
            <div className="pf-reveal">
              <h2 className="pf-title">About me</h2>
              <p className="pf-about__lead">
                A computer science student who likes shipping real products.
              </p>
            </div>
            <div className="pf-about__body">
              <p className="pf-reveal" style={{ "--delay": "0.1s" }}>
                I&apos;m a full-stack developer specializing in the MERN stack
                (MongoDB, Express.js, React.js and Node.js). I build web
                applications, REST APIs and secure JWT authentication with
                refresh tokens.
              </p>
              <p className="pf-reveal" style={{ "--delay": "0.2s" }}>
                I also work in agentic AI, using LangChain and LangGraph to
                build AI-powered applications and intelligent workflows. I have
                a foundation in system design: application architecture,
                scalability and efficient software.
              </p>
              <p className="pf-reveal" style={{ "--delay": "0.3s" }}>
                I&apos;m in my 5th semester of a BS in Computer Science at
                Muhammad Ali Jinnah University, and I use that time to build
                scalable apps that solve real problems.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section id="skills" className="pf-section">
          <div className="pf-wrap">
            <h2 className="pf-title pf-reveal">Skills</h2>
            <div className="pf-skills">
              {SKILLS.map((s, idx) => (
                <div
                  className="pf-card pf-skill pf-reveal"
                  key={s.group}
                  style={{ "--delay": `${(idx % 4) * 0.08}s` }}
                >
                  <h3>{s.group}</h3>
                  <ul>
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" className="pf-section">
          <div className="pf-wrap">
            <h2 className="pf-title pf-reveal">Projects</h2>

            <div className="pf-featured">
              {FEATURED.map((p, idx) => (
                <article
                  className="pf-card pf-feature pf-reveal"
                  key={p.title}
                  style={{ "--delay": `${idx * 0.12}s` }}
                >
                  <p className="pf-feature__tag">{p.tag}</p>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="pf-feature__links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label} on GitHub
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <h3 className="pf-subtitle pf-reveal">Live websites</h3>
            <p className="pf-subtext pf-reveal" style={{ "--delay": "0.08s" }}>
              Open any of these to see the site running.
            </p>

            <div className="pf-clones">
              {CLONES.map((c, idx) => (
                <a
                  key={c.href}
                  className="pf-card pf-clone pf-reveal"
                  style={{ "--delay": `${(idx % 3) * 0.09}s` }}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${c.title}, opens ${hostOf(c.href)} in a new tab`}
                >
                  <div className="pf-clone__bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{hostOf(c.href)}</span>
                  </div>
                  <div className="pf-clone__body">
                    <span className="pf-clone__initial" aria-hidden="true">
                      {c.title.charAt(0)}
                    </span>
                    <span className="pf-clone__title">{c.title}</span>
                    <span className="pf-clone__cta">Visit website</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Education & training ---------- */}
        <section id="journey" className="pf-section">
          <div className="pf-wrap">
            <h2 className="pf-title pf-reveal">Education and training</h2>
            <ol className="pf-timeline">
              {JOURNEY.map((j, idx) => (
                <li
                  key={j.title}
                  className="pf-reveal"
                  style={{ "--delay": `${idx * 0.12}s` }}
                >
                  <p className="pf-timeline__when">{j.when}</p>
                  <h3>{j.title}</h3>
                  <p className="pf-timeline__place">{j.place}</p>
                  <p>{j.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="pf-section pf-section--last">
          <div className="pf-wrap pf-contact">
            <div className="pf-reveal">
              <h2 className="pf-title">Contact</h2>
              <p className="pf-contact__lead">
                Have a role in mind? Send me a
                message and I&apos;ll get back to you.
              </p>
              <a className="pf-btn pf-btn--primary" href="mailto:muneeb.ghulamhussain1@gmail.com">
                Email me
              </a>
            </div>
            <ul className="pf-contact__list pf-reveal" style={{ "--delay": "0.14s" }}>
              {CONTACT.map((c) => (
                <li key={c.label}>
                  <span>{c.label}</span>
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="pf-footer">
        <div className="pf-wrap">
          <p>© {new Date().getFullYear()} Muneeb Ghulam Hussain.</p>
        </div>
      </footer>
    </div>
  );
}
