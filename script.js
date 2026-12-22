/* ==========================================================================
   Yash Padme — Portfolio Scripts
   Handles theme switcher, motion canvas, project modal, filtering, & form
   ========================================================================== */

(() => {
  "use strict";

  const THEME_META_COLORS = {
    cyan: "#0b1018",
    indigo: "#0d0f1d",
    emerald: "#091310",
    amber: "#14100b",
    rose: "#150c12",
    light: "#f8fafc",
  };

  // Detailed case-study content shown inside the <dialog> modal
  const PROJECT_DETAILS = {
    querysense: {
      category: "Full-Stack AI · Data Systems",
      title: "QuerySense — AI SQL Analyst",
      image: "",
      cover: false,
      problem:
        "Non-technical teams struggle to translate business questions into safe, optimized SQL, while naive LLM-to-SQL wrappers lack schema visibility, query plan feedback, and read-only guardrails.",
      approach:
        "Architected a decoupled full-stack platform with a Next.js 14 (TypeScript) frontend and FastAPI backend. The intelligence layer runs a LangChain ReAct agent backed by Groq’s Llama 3.3 70B model, orchestrating SQL introspection, EXPLAIN QUERY PLAN optimization, and JSON chart-spec generation tools.",
      highlights: [
        "Interactive visual ER diagram built with @xyflow/react (React Flow) showing PK/FK links and column types.",
        "Read-only safety guardrails: prompt enforcement, regex validation blocking DDL/DML, and max_iterations=10 loop caps.",
        "Dual-layer memory with per-user SQLite chat history and Clerk authentication (OAuth & magic links).",
        "Rich Markdown/table responses with SQL copy actions, Docker Compose setup, and GitHub Actions CI/CD.",
      ],
      tech: [
        "Next.js 14",
        "TypeScript",
        "FastAPI",
        "Python",
        "LangChain",
        "Llama 3.3 70B",
        "React Flow",
        "Clerk",
        "SQLite",
        "Docker",
        "GitHub Actions",
      ],
      links: [
        {
          label: "Live Demo",
          url: "https://query-sense-ai-sql-analyst.vercel.app",
          primary: true,
        },
        {
          label: "Source Code",
          url: "https://github.com/Yash-Padme/QuerySense-AI-SQL-Analyst",
        },
      ],
    },
    medimeet: {
      category: "Full-Stack / SDE",
      title: "Medi Meet — Telemedicine Platform",
      image: "images/medimeet.png",
      cover: true,
      problem:
        "Patients need a dependable way to discover verified doctors, book time slots without double-booking, and join private video consultations from any device.",
      approach:
        "Built a full-stack Next.js 15 application backed by PostgreSQL and Prisma ORM. Implemented role-based authentication via Clerk, credit-based booking transactions, and embedded WebRTC video rooms using the Vonage API.",
      highlights: [
        "End-to-end role workflows for patients, doctors, and admins.",
        "Atomic credit deduction and scheduling checks to prevent slot conflicts.",
        "Real-time browser-based video calls without extra client installs.",
      ],
      tech: ["Next.js 15", "React", "PostgreSQL", "Prisma ORM", "Clerk OAuth", "Vonage API", "Tailwind CSS"],
      links: [
        { label: "Live Demo", url: "https://medi-meet-three.vercel.app/", primary: true },
        { label: "Source Code", url: "https://github.com/Yash-Padme/Medi_Meet" },
      ],
    },
    jadoo: {
      category: "Full-Stack / SDE",
      title: "Jadoo — AR/VR Real Estate Platform",
      image: "images/jadoo.png",
      cover: true,
      problem:
        "Static photo listings make it hard for buyers to judge room layout and flow before scheduling an in-person visit.",
      approach:
        "Developed a MERN-stack platform with Redux state management, immersive virtual tour views, voice-assisted search using the Web Speech API, and structured REST booking endpoints.",
      highlights: [
        "Interactive 360° property previews improving discovery speed.",
        "Hands-free voice search integrated natively in the browser.",
        "Clean client-server separation deployed on Render.",
      ],
      tech: ["React", "Redux", "Node.js", "Express.js", "MongoDB", "Web Speech API", "Tailwind CSS"],
      links: [
        {
          label: "Live Demo",
          url: "https://jadoo-ar-vr-real-estate-platform-frontend.onrender.com",
          primary: true,
        },
        {
          label: "Source Code",
          url: "https://github.com/Yash-Padme/Jadoo--AR-VR-Real-Estate-Platform",
        },
      ],
    },
    padmegpt: {
      category: "AI Full-Stack App",
      title: "PadmeGPT — Multi-Thread AI Chat",
      image: "images/padmegpt.png",
      cover: false,
      problem:
        "Quick API demos lose context on refresh and lack organized multi-conversation history.",
      approach:
        "Built a React + Express + MongoDB chat client connected to the Gemini API with Context API state syncing, persistent thread storage, and formatted Markdown + code responses.",
      highlights: [
        "Persistent conversation threads stored per session in MongoDB.",
        "Responsive chat UI with crisp Markdown rendering.",
        "Modular API proxy keeping model keys safely on the backend.",
      ],
      tech: ["React", "Node.js", "Express.js", "MongoDB", "Gemini API", "Context API", "Markdown"],
      links: [{ label: "Source Code", url: "https://github.com/Yash-Padme/PadmeGPT", primary: true }],
    },
    crs: {
      category: "Analytics & ML",
      title: "CRS Credit Risk Scorecard",
      image: "images/crs.png",
      cover: false,
      problem:
        "Lenders need interpretable, consistent credit-risk scoring rather than opaque manual spreadsheet reviews.",
      approach:
        "Engineered borrower risk features in Pandas, trained and evaluated classification models in Scikit-learn, and shipped an interactive Streamlit web app for live applicant scoring.",
      highlights: [
        "Real-time probability and scorecard output via Streamlit UI.",
        "Structured feature engineering and statistical validation pipeline.",
        "Bridges quantitative risk modeling with business lending rules.",
      ],
      tech: ["Python", "Scikit-learn", "Pandas", "Statistical Modeling", "Feature Engineering", "Streamlit"],
      links: [
        {
          label: "Open Streamlit App",
          url: "https://crs-credit-risk-scorecard-project-yashpadme.streamlit.app/",
          primary: true,
        },
        { label: "Source Code", url: "https://github.com/Yash-Padme/CRS_Credit-Risk-Scorecard-Project" },
      ],
    },
    etailing: {
      category: "Analytics & ML",
      title: "E-Tailing Customer Segmentation",
      image: "images/etailing.png",
      cover: false,
      problem:
        "Uniform promotions waste marketing spend when customer value and buying frequency vary sharply.",
      approach:
        "Cleaned transactional e-commerce data, constructed behavioral metrics, and applied clustering in Scikit-learn to identify distinct customer segments with clear visuals.",
      highlights: [
        "Separated high-value repeat buyers from at-risk and occasional shoppers.",
        "Translates cluster stats into concrete retention campaign actions.",
        "Well-documented EDA charts built with Matplotlib and Seaborn.",
      ],
      tech: ["Python", "Pandas", "Scikit-learn", "Clustering", "Matplotlib", "Seaborn"],
      links: [
        {
          label: "View Repository",
          url: "https://github.com/Yash-Padme/E-Tailing-Customer-Segmentation",
          primary: true,
        },
      ],
    },
    vendor: {
      category: "BI & Financial Analytics",
      title: "Vendor Performance & Profitability Analysis",
      image: "images/vendor.png",
      cover: false,
      problem:
        "Procurement teams often lack visibility into which vendors actually drive margin after discounts and volume skew.",
      approach:
        "Aggregated purchase, sales, and inventory metrics in Python/Pandas to compute vendor-level gross margins, turnover ratios, and comparative profitability benchmarks.",
      highlights: [
        "Surfaced margin-dilutive vs high-leverage supplier partnerships.",
        "Built repeatable KPI calculations suitable for BI dashboards.",
        "Delivered clear executive recommendations grounded in unit economics.",
      ],
      tech: ["Python", "Pandas", "Business Intelligence", "KPI Design", "Financial Analysis"],
      links: [
        {
          label: "View Repository",
          url: "https://github.com/Yash-Padme/Vendor-Performance-and-Profitability-Analysis",
          primary: true,
        },
      ],
    },
    "itc-brm": {
      category: "MBA Case Study",
      title: "BRM Case Study — ITC Hotels",
      image: "",
      cover: false,
      problem:
        "Luxury hospitality competes on repeat trust and consistent service—making structured relationship management critical to profitability.",
      approach:
        "Evaluated ITC Hotels’ Business Relationship Management framework across guest segmentation, loyalty programs, service delivery operations, and sustainability positioning.",
      highlights: [
        "Mapped operational touchpoints driving guest retention and lifetime value.",
        "Identified practical process improvements to strengthen profitability.",
        "Reflects integrated MBA strategy work paired with analytical framing.",
      ],
      tech: ["BRM Strategy", "Hospitality Ops", "Strategic Management", "Customer Relations", "MBA"],
      links: [
        {
          label: "Read Case Study",
          url: "https://github.com/Yash-Padme/Case-Studies/tree/main/MBA_Case-Studies",
          primary: true,
        },
      ],
    },
  };

  /* ---------- 1. Header Scroll State & Active Nav Highlight ---------- */
  function initHeader() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("primary-nav");
    const navLinks = navMenu ? Array.from(navMenu.querySelectorAll("a[href^='#']")) : [];

    const onScroll = () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer toggle
    if (menuToggle && navMenu) {
      const closeNav = () => {
        navMenu.classList.remove("is-open");
        menuToggle.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      };

      menuToggle.addEventListener("click", () => {
        const open = navMenu.classList.toggle("is-open");
        menuToggle.classList.toggle("is-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          if (window.matchMedia("(max-width: 860px)").matches) closeNav();
        });
      });

      document.addEventListener("click", (event) => {
        if (
          navMenu.classList.contains("is-open") &&
          !navMenu.contains(event.target) &&
          !menuToggle.contains(event.target)
        ) {
          closeNav();
        }
      });
    }

    // Highlight active section while scrolling
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  /* ---------- 2. Multi-Color Theme Switcher & Motion Toggle ---------- */
  function initThemeAndMotion(onPaletteChange, onMotionChange) {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    const popover = document.getElementById("theme-popover");
    const themeOptions = Array.from(document.querySelectorAll("[data-theme-choice]"));
    const motionBtn = document.getElementById("motion-toggle");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const syncSelected = (theme) => {
      themeOptions.forEach((btn) => {
        const active = btn.dataset.themeChoice === theme;
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      if (metaTheme && THEME_META_COLORS[theme]) {
        metaTheme.setAttribute("content", THEME_META_COLORS[theme]);
      }
    };

    const setTheme = (theme) => {
      root.setAttribute("data-theme", theme);
      try {
        localStorage.setItem("yp-theme", theme);
      } catch (e) {
        /* ignore */
      }
      syncSelected(theme);
      // Let computed CSS vars settle before updating canvas RGB
      requestAnimationFrame(() => onPaletteChange());
    };

    const initialTheme = root.getAttribute("data-theme") || "cyan";
    syncSelected(initialTheme);

    themeOptions.forEach((btn) => {
      btn.addEventListener("click", () => setTheme(btn.dataset.themeChoice));
    });

    // Motion background toggle
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let motionOn = !prefersReduced && root.getAttribute("data-motion") !== "off";

    const syncMotion = () => {
      root.setAttribute("data-motion", motionOn ? "on" : "off");
      if (motionBtn) motionBtn.setAttribute("aria-pressed", String(motionOn));
      onMotionChange(motionOn);
    };
    syncMotion();

    if (motionBtn) {
      motionBtn.addEventListener("click", () => {
        motionOn = !motionOn;
        try {
          localStorage.setItem("yp-motion", motionOn ? "on" : "off");
        } catch (e) {
          /* ignore */
        }
        syncMotion();
      });
    }

    // Popover open/close
    if (toggleBtn && popover) {
      const closePopover = () => {
        popover.hidden = true;
        toggleBtn.setAttribute("aria-expanded", "false");
      };

      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = popover.hidden;
        popover.hidden = !willOpen;
        toggleBtn.setAttribute("aria-expanded", String(willOpen));
      });

      document.addEventListener("click", (e) => {
        if (!popover.hidden && !popover.contains(e.target) && !toggleBtn.contains(e.target)) {
          closePopover();
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !popover.hidden) {
          closePopover();
          toggleBtn.focus();
        }
      });
    }
  }

  /* ---------- 3. Subtle Interactive Motion Background Canvas ---------- */
  function createMotionBackground() {
    const canvas = document.getElementById("motion-bg");
    if (!canvas) {
      return { refreshPalette: () => {}, setEnabled: () => {} };
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return { refreshPalette: () => {}, setEnabled: () => {} };
    }

    let width = 0;
    let height = 0;
    let rafId = null;
    let enabled = true;
    let nodes = [];
    let pointer = { x: -9999, y: -9999 };
    let colorA = "34, 211, 238";
    let colorB = "59, 130, 246";
    let isLight = false;

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      colorA = styles.getPropertyValue("--canvas-rgb").trim() || "34, 211, 238";
      colorB = styles.getPropertyValue("--canvas-rgb-2").trim() || "59, 130, 246";
      isLight = document.documentElement.getAttribute("data-theme") === "light";
    };

    const seedNodes = () => {
      const count = window.innerWidth < 768 ? 22 : 44;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: Math.random() * 1.8 + 1,
        alt: i % 3 === 0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
      if (!enabled) drawFrame(false);
    };

    const drawFrame = (step = true) => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = window.innerWidth < 768 ? 115 : 145;
      const lineAlphaScale = isLight ? 0.14 : 0.16;
      const dotAlpha = isLight ? 0.36 : 0.45;

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];

        if (step) {
          // Gentle mouse repulsion on desktop pointer
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 0) {
            const push = (130 - dist) / 130;
            p.x += (dx / dist) * push * 0.9;
            p.y += (dy / dist) * push * 0.9;
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -20) p.x = width + 20;
          else if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          else if (p.y > height + 20) p.y = -20;
        }

        // Connecting lines between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * lineAlphaScale;
            ctx.strokeStyle = `rgba(${p.alt ? colorB : colorA}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${p.alt ? colorB : colorA}, ${dotAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!enabled || document.hidden) return;
      drawFrame(true);
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (enabled && !document.hidden) tick();
      else drawFrame(false);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "mouse") {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
        }
      },
      { passive: true }
    );
    window.addEventListener("pointerleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && enabled) {
        start();
      }
    });

    readPalette();
    resize();

    return {
      refreshPalette: () => {
        readPalette();
        if (!enabled) drawFrame(false);
      },
      setEnabled: (next) => {
        enabled = next;
        start();
      },
    };
  }

  /* ---------- 4. Hero Role Typewriter ---------- */
  function initTypewriter() {
    const el = document.getElementById("typed-role");
    if (!el) return;

    const roles = [
      "Software Development Engineer",
      "Full-Stack Developer",
      "Analytics Engineer",
      "Product & Business Analyst",
    ];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const loop = () => {
      const current = roles[roleIdx];
      el.textContent = current.slice(0, charIdx);

      let delay = deleting ? 36 : 68;
      if (!deleting && charIdx === current.length) {
        deleting = true;
        delay = 1900;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 320;
      } else {
        charIdx += deleting ? -1 : 1;
      }
      setTimeout(loop, delay);
    };

    setTimeout(loop, 1800);
  }

  /* ---------- 5. Experience Accordion ---------- */
  function initExperienceAccordion() {
    const headers = document.querySelectorAll(".exp-header");
    headers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const body = btn.nextElementSibling;
        btn.setAttribute("aria-expanded", String(!expanded));
        if (body) body.classList.toggle("is-open", !expanded);
      });
    });
  }

  /* ---------- 6. Project Filtering ---------- */
  function initProjectFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });

        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
          if (match) card.classList.add("is-visible");
        });
      });
    });
  }

  /* ---------- 7. Project Case Study Modal (<dialog>) ---------- */
  function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    if (!modal || typeof modal.showModal !== "function") return;

    const categoryEl = document.getElementById("modal-category");
    const titleEl = document.getElementById("modal-title");
    const mediaWrap = document.getElementById("modal-media-wrap");
    const imgEl = document.getElementById("modal-image");
    const problemEl = document.getElementById("modal-problem");
    const approachEl = document.getElementById("modal-approach");
    const highlightsEl = document.getElementById("modal-highlights");
    const techEl = document.getElementById("modal-tech");
    const linksEl = document.getElementById("modal-links");

    const openProject = (id) => {
      const data = PROJECT_DETAILS[id];
      if (!data) return;

      categoryEl.textContent = data.category;
      titleEl.textContent = data.title;
      problemEl.textContent = data.problem;
      approachEl.textContent = data.approach;

      if (data.image) {
        mediaWrap.hidden = false;
        mediaWrap.classList.toggle("is-cover", Boolean(data.cover));
        imgEl.src = data.image;
        imgEl.alt = `${data.title} preview`;
      } else {
        mediaWrap.hidden = true;
      }

      highlightsEl.innerHTML = "";
      data.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        highlightsEl.appendChild(li);
      });

      techEl.innerHTML = "";
      data.tech.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        techEl.appendChild(li);
      });

      linksEl.innerHTML = "";
      data.links.forEach((link) => {
        const a = document.createElement("a");
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = link.primary ? "btn btn-primary" : "btn btn-secondary";
        a.textContent = link.label;
        linksEl.appendChild(a);
      });

      modal.showModal();
    };

    document.querySelectorAll(".details-trigger").forEach((btn) => {
      btn.addEventListener("click", () => openProject(btn.dataset.projectId));
    });

    if (closeBtn) closeBtn.addEventListener("click", () => modal.close());

    // Close when clicking the backdrop outside dialog box
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  }

  /* ---------- 8. Direct Resume Download (no form gate) ---------- */
  function initResumeDownload() {
    const btn = document.getElementById("download-resume-btn");
    if (!btn) return;

    const getDateTag = () => {
      const now = new Date();
      const day = now.getDate();
      const month = now.toLocaleString("en-US", { month: "short" });
      return `${day}${month}${now.getFullYear()}`;
    };

    btn.addEventListener("click", async () => {
      const pdfUrl = "images/Portfolio.pdf";
      const fileName = `YashPadme_Resume_${getDateTag()}.pdf`;
      const original = btn.innerHTML;
      btn.disabled = true;

      try {
        const res = await fetch(pdfUrl);
        if (!res.ok) throw new Error("Resume unavailable");
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
      } catch (err) {
        // Fallback if opened directly from file:// where fetch may be blocked
        window.open(pdfUrl, "_blank", "noopener,noreferrer");
      } finally {
        btn.disabled = false;
        btn.innerHTML = original;
      }
    });
  }

  /* ---------- 9. Copy Email & Inline Contact Form ---------- */
  function initContact() {
    const copyBtn = document.getElementById("copy-email");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = copyBtn.dataset.copy;
        const label = copyBtn.querySelector("span");
        try {
          await navigator.clipboard.writeText(text);
          if (label) label.textContent = "Copied!";
        } catch (err) {
          if (label) label.textContent = "Copy manually";
        }
        setTimeout(() => {
          if (label) label.textContent = "Copy";
        }, 1800);
      });
    }

    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    if (!form || !statusEl) return;

    const showStatus = (msg, ok) => {
      statusEl.hidden = false;
      statusEl.textContent = msg;
      statusEl.className = `form-status ${ok ? "is-success" : "is-error"}`;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const original = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = "<span>Sending...</span>";
      statusEl.hidden = true;

      try {
        const payload = Object.fromEntries(new FormData(form));
        const res = await fetch(form.action, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          const msg = data.errors?.[0]?.message || "Could not send message. Please email me directly.";
          showStatus(msg, false);
          return;
        }

        form.reset();
        showStatus("Message sent! Thanks for reaching out — I’ll reply soon.", true);
      } catch (err) {
        showStatus("Network error. Please email yashpadme13@gmail.com directly.", false);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = original;
      }
    });
  }

  /* ---------- 10. Scroll Reveal ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const motionBg = createMotionBackground();
    initHeader();
    initThemeAndMotion(motionBg.refreshPalette, motionBg.setEnabled);
    initTypewriter();
    initExperienceAccordion();
    initProjectFilter();
    initProjectModal();
    initResumeDownload();
    initContact();
    initReveal();
  });
})();
