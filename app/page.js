"use client";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import ProjectCard from "../components/ProjectCard";

const Section = ({ id, title, children }) => (
  <section id={id} className="relative scroll-mt-24 py-16">
    <div className="mx-auto max-w-6xl px-4">
      <h2 className="mb-8 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {children}
    </div>
  </section>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl bg-white/5 p-6 shadow-xl ring-1 ring-white/10 backdrop-blur ${className}`}
  >
    {children}
  </div>
);

const Chip = ({ label }) => (
  <span className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-sm text-white/90">
    {label}
  </span>
);

const Badge = ({ label, tone = "teal" }) => {
  const tones = {
    teal: "bg-teal-500/20 text-teal-300 ring-teal-400/30 border-teal-400/20",
    violet:
      "bg-violet-500/20 text-violet-300 ring-violet-400/30 border-violet-400/20",
    sky: "bg-sky-500/20 text-sky-300 ring-sky-400/30 border-sky-400/20",
    amber:
      "bg-amber-500/20 text-amber-300 ring-amber-400/30 border-amber-400/20",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 border ${
        tones[tone] || tones.teal
      }`}
    >
      {label}
    </span>
  );
};

export default function Page() {
  const img = {
    headshot: "/img/headshot.jpg", // Photo 1
    casual: "/img/casual.jpg", // Photo 2
    projCrime: "/img/proj-crime.jpg",
    projMusic: "/img/proj-music.jpg",
    projLung: "/img/proj-lung.jpg",
  };

  const links = {
    resume: "/resume/Benedict_Antonio-Mervyn-Resume.pdf",
    linkedin: "https://www.linkedin.com/in/antoniomervyn/",
    github: "https://github.com/Antonio-Mervyn",
    email: "mailto:antoniomervyn@gmail.com",
    phone: "tel:+19432389875",
    proj: {
      lung: "https://github.com/Antonio-Mervyn/Lung-Cancer-Detection",
      music:
        "https://github.com/Antonio-Mervyn/Music-Recommendation-System-using-Deep-Learning",
      crime:
        "https://github.com/Antonio-Mervyn/Spatiotemporal-Crime-Pattern-Analysis-Detecting-Modeling-and-Forecasting-Crime-Hotspots",
    },
  };

  //  UPDATED SKILLS
  const skills = {
    "Programming & Development": [
      "Python",
      "SQL",
      "C/C++",
      "JavaScript/TypeScript",
      "HTML/CSS",
      "Bootstrap",
      "React",
      "Angular",
      "Node.js",
      "Django",
      "REST APIs",
      "FastAPI",
      "Git",
      "Tableau",
      "Power BI",
    ],
    "ML & AI": [
      "TensorFlow",
      "PyTorch",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "SciPy",
      "OpenCV",
      "statsmodels",
      "sktime",
      "MLflow",
      "Optuna",
      "ONNX",
      "CUDA",
      "TensorRT",
      "Hugging Face Transformers",
      "LangChain",
      "NLTK",
      "spaCy",
      "MCP",
      "FFT",
      "Wavelets",
    ],
    "Cloud & DevOps": [
      "AWS",
      "GCP",
      "Azure",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Jenkins",
      "Databricks",
      "Delta Lake",
      "Postman",
      "Ray",
    ],
    Databases: [
      "DynamoDB",
      "PostgreSQL",
      "MongoDB",
      "Cassandra",
      "Snowflake",
      "BigQuery",
      "Redshift",
      "MySQL",
      "SQLite",
    ],
  };

  // gradient rims for SKILLS 
  const skillGrad = {
    "Programming & Development":
      "bg-[linear-gradient(120deg,rgba(56,189,248,.35),rgba(99,102,241,.35))]",
    "ML & AI":
      "bg-[linear-gradient(120deg,rgba(168,85,247,.35),rgba(56,189,248,.35))]",
    "Cloud & DevOps":
      "bg-[linear-gradient(120deg,rgba(45,212,191,.35),rgba(56,189,248,.35))]",
    Databases:
      "bg-[linear-gradient(120deg,rgba(251,191,36,.35),rgba(244,63,94,.35))]",
  };

  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");
    const mailto = `mailto:antoniomervyn@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(
      name
    )}&body=${encodeURIComponent(message + "\n\nFrom: " + email)}`;
    window.location.href = mailto;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Background (NO moving blob / NO pulse) */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60rem_60rem_at_15%_-10%,#6b5cff/18%,transparent),radial-gradient(45rem_45rem_at_90%_0%,#14b8a6/12%,transparent),radial-gradient(36rem_36rem_at_50%_120%,#ff6b6b/10%,transparent),conic-gradient(from_210deg_at_10%_10%,#0a0f1f,#0b1224,#101b33,#0a0f1f)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.06)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#home" className="text-lg font-semibold">
            Benedict Antonio Mervyn
          </a>
          <ul className="hidden gap-6 text-sm sm:flex">
            {[
              ["About", "home"],
              ["Experience", "experience"],
              ["Education", "education"],
              ["Skills", "skills"],
              ["Projects", "projects"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-white/80 hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a
              href={links.linkedin}
              aria-label="LinkedIn"
              className="p-2 hover:text-teal-300"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={links.github}
              aria-label="GitHub"
              className="p-2 hover:text-teal-300"
            >
              <Github size={20} />
            </a>
            <a
              href={links.resume}
              className="hidden rounded-xl bg-white/10 px-3 py-2 text-sm font-medium ring-1 ring-white/20 hover:bg-white/15 sm:block"
            >
              Resume
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="relative py-10 sm:py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:grid-cols-2">
          {/* Left: crossfade slider */}
          <div className="relative mx-auto h-[480px] w-[360px] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10 sm:h-[520px] sm:w-[400px]">
            <img
              src={img.headshot}
              alt="Portrait 1"
              className="absolute inset-0 h-full w-full object-cover opacity-100 animate-fade-swap"
            />
            <img
              src={img.casual}
              alt="Portrait 2"
              className="absolute inset-0 h-full w-full object-cover opacity-0 animate-fade-swap [animation-delay:3.5s]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/15" />
          </div>

          {/* Right: About me */}
          <div className="sm:pt-1">
            <h1 className="mb-3 text-2xl font-bold tracking-tight sm:text-3xl">
              About me
            </h1>

            <div className="space-y-3 text-white/85 text-[15px] leading-relaxed">
              <p className="about-step" style={{ animationDelay: "0s" }}>
                Hi, I’m Benedict Antonio Mervyn, a{" "}
                <span className="sweep">
                  Master’s student in Data Science and Analytics
                </span>{" "}
                at{" "}
                <span className="sweep">
                  Georgia State University (GPA 4.0/4.0)
                </span>
                . I have 3+ years of experience across{" "}
                <span className="sweep">KCF Technologies</span>,{" "}
                <span className="sweep">Cognizant</span>, and the{" "}
                <span className="sweep">Data Mining Lab at GSU</span>, where I
                develop intelligent models and scalable ML pipelines, applying
                data-driven approaches to solve real-world challenges across
                industries.
              </p>

              <p className="about-step" style={{ animationDelay: "2s" }}>
                I enjoy building solutions that merge creativity with technical
                rigor, whether it’s powering smarter decision-making, predicting
                outcomes, or driving business value from raw data. My experience
                spans <span className="sweep">cloud platforms</span>,{" "}
                <span className="sweep">large-scale analytics</span>, and{" "}
                <span className="sweep">applied AI</span>, and I thrive in
                dynamic environments where innovation meets impact.
              </p>

              <p className="about-step" style={{ animationDelay: "4s" }}>
                I’m passionate about leveraging technology to drive real-world
                change, and I thrive on solving complex problems that require
                both analytical depth and innovative thinking. Always eager to
                explore new frontiers, I aim to deliver solutions that not only
                meet business needs but also create lasting impact.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={links.resume}
                className="rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-teal-400"
              >
                Download Resume
              </a>
              <a
                href="#projects"
                className="rounded-xl border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
              >
                View Projects
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-white/80 text-[14px]">
              <a
                href={links.email}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Mail size={16} />
                antoniomervyn@gmail.com
              </a>
              <a
                href={links.phone}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Phone size={16} />+1 (943) 238-9875
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <Section id="experience" title="Experience">
        <div className="grid gap-6 md:grid-cols-2">
          {/* KCF */}
          <div className="relative group h-full">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(45,212,191,.35),rgba(99,102,241,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative h-full rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px] flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Associate Data Scientist · KCF Technologies
                  </h3>
                  <p className="text-sm text-white/60">
                    Pennsylvania, USA · Jun 2025 – Present
                  </p>
                </div>
                <Badge label="High Recall Models" tone="teal" />
              </div>

              <ul className="mt-3 list-disc space-y-2 pl-8 text-sm leading-relaxed text-white/85">
                <li>
                  Built fault-type classifiers for fan and pump vibration
                  time-series using ML/deep models (XGBoost, LightGBM, CNN, MLP,
                  RNN, LSTM), achieving F1 &gt; 0.85 and recall &gt; 0.90 for
                  bearing and imbalance faults.
                </li>
                <li>
                  Built a motor current anomaly detection system using Motor
                  Current Signature Analysis, leveraging FAISS similarity
                  against healthy baseline waveforms and tuning decision
                  thresholds for early fault detection.
                </li>
                <li>
                  Productionized real-time fault detection in Databricks using
                  PySpark (Delta Lake, MLflow) for mud pumps, motors, and gears;
                  contributed to SMARTdiagnostics (Best AI Innovation Award, IMC
                  2025).
                </li>
              </ul>

              <div className="mt-auto pt-4 flex flex-wrap gap-2 text-xs text-white/80">
                {[
                  "Databricks",
                  "PySpark",
                  "Delta Lake",
                  "MLflow",
                  "FAISS",
                  "XGBoost",
                  "LightGBM",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Cognizant */}
          <div className="relative group h-full">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(99,102,241,.35),rgba(168,85,247,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative h-full rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px] flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Data Analyst · Cognizant
                  </h3>
                  <p className="text-sm text-white/60">
                    Bangalore, India · Jan 2022 – Jul 2024
                  </p>
                </div>
                <Badge label="98% Accuracy" tone="violet" />
              </div>

              <ul className="mt-3 list-disc space-y-2 pl-8 text-sm leading-relaxed text-white/85">
                <li>
                  Deployed Random Forest, XGBoost, and Gradient Boosting models
                  in AWS SageMaker for Bayer cardiovascular risk prediction,
                  achieving 98.2% accuracy and ROC-AUC ~ 0.98.
                </li>
                <li>
                  Built AWS data pipelines (Glue, Lambda, Step Functions,
                  CloudWatch) using Python, SQL, PySpark to process large-scale
                  healthcare datasets, reducing model training data availability
                  latency by 62%.
                </li>
                <li>
                  Managed data across S3, DynamoDB, and Snowflake with CI/CD
                  deployments to enable scalable analytics and ML training.
                </li>
              </ul>

              <div className="mt-auto pt-4 flex flex-wrap gap-2 text-xs text-white/80">
                {[
                  "AWS SageMaker",
                  "AWS Glue",
                  "Lambda",
                  "Step Functions",
                  "CloudWatch",
                  "Snowflake",
                  "DynamoDB",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Data Mining Lab, GSU */}
          <div className="relative group h-full">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(56,189,248,.35),rgba(16,185,129,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative h-full rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px] flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Graduate AI Researcher · Data Mining Lab, Georgia State
                    University
                  </h3>
                  <p className="text-sm text-white/60">
                    Atlanta, USA · Aug 2024 – Present
                  </p>
                </div>
                <Badge label="Space Weather Forecasting" tone="sky" />
              </div>

              <ul className="mt-3 list-disc space-y-2 pl-8 text-sm leading-relaxed text-white/85">
                <li>
                  Built a production-grade Python Explainable AI (XAI) library
                  that generates attribution maps in a unified schema for image,
                  time-series, and tabular models for consistent
                  interpretability.
                </li>
                <li>
                  Enabled reproducible interpretability across applied and
                  research workflows for multimodal datasets with consistent
                  attribution interfaces and outputs.
                </li>
                <li>
                  Integrated transformer-based and deep time-series
                  architectures with Integrated Gradients, Occlusion, ICE, and
                  other attribution methods via a modular adapter-based design.
                </li>
              </ul>

              <div className="mt-auto pt-4 flex flex-wrap gap-2 text-xs text-white/80">
                {[
                  "Python",
                  "XAI",
                  "Transformers",
                  "Integrated Gradients",
                  "Occlusion",
                  "ICE",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sparks */}
          <div className="relative group h-full">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(251,191,36,.35),rgba(244,63,94,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative h-full rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px] flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Data Science and Business Analytics Intern · The Sparks
                    Foundation
                  </h3>
                  <p className="text-sm text-white/60">
                    Remote · Jun 2021 – Aug 2021
                  </p>
                </div>
                <Badge label="Data Visualization" tone="amber" />
              </div>

              <ul className="mt-3 list-disc space-y-2 pl-8 text-sm leading-relaxed text-white/85">
                <li>
                  Delivered business insights, dashboards, and ML-ready datasets
                  using Python with Tableau Prep, KNIME, and Power BI.
                </li>
                <li>
                  Partnered with clients on requirements and led predictive
                  modeling and validation for delivery.
                </li>
                <li>
                  Coordinated a five-member team to execute and deliver project
                  outcomes on schedule.
                </li>
              </ul>

              <div className="mt-auto pt-4 flex flex-wrap gap-2 text-xs text-white/80">
                {[
                  "Python",
                  "Tableau Prep",
                  "KNIME",
                  "Power BI",
                  "Predictive Modeling",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* EDUCATION */}
      <Section id="education" title="Education">
        <div className="grid gap-6 md:grid-cols-2">
          {/* GSU */}
          <div className="relative group">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(45,212,191,.28),rgba(56,189,248,.28))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
              <div className="flex items-start justify-start gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Georgia State University
                  </h3>
                  <p className="text-sm text-white/60">
                    Atlanta, USA · Aug 2024 – May 2026
                  </p>
                </div>
              </div>

              <p className="mt-3 text-white/85">
                Master of Science, Data Science and Analytics - Big Data and
                Machine Learning Concentration
              </p>

              <p className="mt-2 text-sm text-white/70">Grade: 4.0/4.0</p>

              <p className="mt-2 text-sm text-white/70">
                Courses: Machine Learning, Deep Learning, Advanced Data Mining,
                Database Systems, Big Data Programming, Statistical Mathematics.
              </p>
            </div>
          </div>

          {/* DSU */}
          <div className="relative group">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(168,85,247,.25),rgba(99,102,241,.25))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
              <div className="flex items-start justify-start gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Dayananda Sagar University
                  </h3>
                  <p className="text-sm text-white/60">
                    Bangalore, India · Aug 2018 – Jun 2022
                  </p>
                </div>
              </div>

              <p className="mt-3 text-white/85">
                Bachelor of Technology, Computer Science and Engineering
              </p>

              <p className="mt-2 text-sm text-white/70">
                Grade: First Class with Distinction
              </p>

              <p className="mt-2 text-sm text-white/70">
                Courses: Data Structures &amp; Algorithms, Cloud Computing,
                Natural Language Processing, Data Networks, ML for Healthcare,
                Web Development.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" title="Skills">
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="relative group">
              <div
                className={`absolute -inset-px rounded-2xl ${skillGrad[group]} opacity-40 blur transition duration-300 group-hover:opacity-70`}
              />
              <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
                <h3 className="mb-3 text-lg font-semibold">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <Chip key={s} label={s} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" title="Projects">
        <div className="grid gap-6 md:grid-cols-3">
          <ProjectCard
            title="Lung Cancer Detection"
            img={img.projLung}
            description={[
              "Modified EfficientNet-based CNN achieving 97.67% accuracy for early lung cancer detection.",
              "Optimized for compactness to enable scalable medical integration.",
              "Supports early diagnosis and better patient outcomes.",
            ]}
            href={links.proj.lung}
          />
          <ProjectCard
            title="Emotion based Music Recommendation System"
            img={img.projMusic}
            description={[
              "Combines facial expression detection with emotion classification.",
              "Generates personalized playlists.",
              "Real-time emotion-to-music mapping for enhanced engagement.",
            ]}
            href={links.proj.music}
          />
          <ProjectCard
            title="Spatiotemporal Crime Hotspot Prediction"
            img={img.projCrime}
            description={[
              "Developed an advanced multimodal framework combining clustering and graph neural networks.",
              "Forecasts crime hotspots dynamically with high resolution.",
              "Enables proactive, data-driven public safety.",
            ]}
            href={links.proj.crime}
          />
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact">
        <p className="mb-6 text-white/85">
          I’m always excited to take on new projects and challenges, and I’m
          passionate about applying my skills to drive innovation and build
          real-world, high-impact solutions. I’d love to connect and explore
          opportunities to collaborate. Feel free to reach out anytime.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-lg bg-white/5 px-3 py-2 ring-1 ring-white/15 outline-none placeholder:text-white/60"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Your email"
                className="w-full rounded-lg bg-white/5 px-3 py-2 ring-1 ring-white/15 outline-none placeholder:text-white/60"
              />
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Your message"
                className="w-full rounded-lg bg-white/5 px-3 py-2 ring-1 ring-white/15 outline-none placeholder:text-white/60"
              />
              <button className="rounded-xl bg-teal-500 px-4 py-2 font-semibold text-slate-950 hover:bg-teal-400">
                Send
              </button>
            </form>
          </Card>

          <Card>
            <p className="mb-4 text-white/85">Or find me on:</p>
            <div className="flex items-center gap-4">
              <a
                href={links.linkedin}
                className="inline-flex items-center rounded-xl border border-white/20 px-3 py-2 hover:bg-white/10"
              >
                <Linkedin size={18} className="mr-2" />
                LinkedIn
              </a>
              <a
                href={links.github}
                className="inline-flex items-center rounded-xl border border-white/20 px-3 py-2 hover:bg-white/10"
              >
                <Github size={18} className="mr-2" />
                GitHub
              </a>
              <a
                href={links.email}
                className="inline-flex items-center rounded-xl border border-white/20 px-3 py-2 hover:bg-white/10"
              >
                <Mail size={18} className="mr-2" />
                Gmail
              </a>
            </div>
          </Card>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-sm text-white/70">
          <p>
            © {new Date().getFullYear()} Benedict Antonio Mervyn. All Rights
            Reserved
          </p>
          <div className="flex items-center gap-5">
            <a href={links.email} aria-label="Email" className="hover:text-white">
              <Mail size={18} />
            </a>
            <a href={links.phone} aria-label="Call" className="hover:text-white">
              <Phone size={18} />
            </a>
            <a
              href={links.linkedin}
              aria-label="LinkedIn"
              className="hover:text-white"
            >
              <Linkedin size={18} />
            </a>
            <a href={links.github} aria-label="GitHub" className="hover:text-white">
              <Github size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
