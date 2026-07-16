import React, { useEffect, useMemo, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  FiArrowUp,
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiDownload,
  FiEye,
  FiExternalLink,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMenu,
  FiMoon,
  FiPhone,
  FiSend,
  FiSun,
  FiX
} from "react-icons/fi";

const navItems = ["About", "Skills", "Projects", "Certifications", "Resume", "Contact"];

const profile = {
  name: "Shubham G. Survase",
  title: "Computer Science Graduate | MERN Stack Developer | Software Developer",
  tagline: "Passionate about building modern web applications and continuously learning new technologies.",
  email: "surwaseshubhm@gmail.com",
  phone: "+91 9764991522",
  location: "Sastur, Dharashiv, Maharashtra, India",
  linkedin: "https://linkedin.com/in/shubhm-surwase-117936375",
  github: "https://github.com/shubham-719"
};

const projectLinks = {
  voiceAssistantDemo: "https://voice-assistant-fawn-three.vercel.app/"
};

const education = [
  {
    degree: "B.Sc. Computer Science (BCS)",
    institute: "Dayanand Science College, Latur",
    score: "70.61%",
    year: "2026"
  },
  {
    degree: "HSC",
    institute: "Bharat Vidyalaya, Makani",
    score: "76.80%",
    year: "2022"
  },
  {
    degree: "SSC",
    institute: "Shri Shanteshwar Vidyalaya, Sastur",
    score: "78.80%",
    year: "2020"
  }
];

const skills = [
  { group: "Frontend", items: [["HTML", 92], ["CSS", 88], ["JavaScript", 84], ["React.js", 82]] },
  { group: "Backend", items: [["Node.js", 78], ["Express.js", 76]] },
  { group: "Database", items: [["SQL", 80], ["MongoDB", 78]] },
  { group: "Programming", items: [["C", 78], ["C++", 76], ["Java", 74], ["Python", 72]] },
  { group: "Core Concepts", items: [["DBMS", 82], ["OOPs", 84], ["Data Structures", 76]] }
];

const certifications = [
  { title: "IBM SkillsBuild Certificate I", issuer: "IBM SkillsBuild", file: "IBMDesign20251225-30-hnjtpf.pdf" },
  { title: "IBM SkillsBuild Certificate II", issuer: "IBM SkillsBuild", file: "IBMDesign20251225-32-4ucw81.pdf" },
  { title: "IBM SkillsBuild Certificate III", issuer: "IBM SkillsBuild", file: "IBMDesign20251225-32-vgsb7k.pdf" },
  { title: "Infosys Certificate", issuer: "Infosys", file: "Infosis.pdf" },
  { title: "Cybersecurity", issuer: "Skill India · Tech Mahindra Foundation", file: "certificate_9390e20a-9cac-48f7-9fb4-35eddca4aeae_page-0001.jpg", image: true },
  { title: "Python Essentials 1", issuer: "Cisco Networking Academy", file: "Python_Essentials_1_certificate_surwaseshubhm-gmail-com_192b6f80-eab5-4be2-a291-aa759b56f0b8_page-0001.jpg", image: true, thumbnail: "python-essentials-1.1.png" },
  { title: "Python Essentials 2", issuer: "Cisco Networking Academy", file: "Python_Essentials_2_certificate_surwaseshubhm-gmail-com_67a97690-42b6-4f0b-9f74-527443bf4a1c.pdf", thumbnail: "python-essentials-2.png" },
  { title: "Generative AI Essentials", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_46355.pdf", thumbnail: "SHUBHAM_SURAVASE_46355_page-0001.jpg" },
  { title: "Introduction to Soft Skills", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5213691.pdf", thumbnail: "SHUBHAM_SURAVASE_5213691_page-0001.jpg" },
  { title: "Write Effective Resume and Cover Letter", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5222188.pdf", thumbnail: "SHUBHAM_SURAVASE_5222188_page-0001.jpg" },
  { title: "Presentation Skills", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5222259.pdf", thumbnail: "SHUBHAM_SURAVASE_5222259_page-0001.jpg" },
  { title: "Be Prepared for Group Discussions", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5231024.pdf", thumbnail: "SHUBHAM_SURAVASE_5231024.jpg" },
  { title: "Career Edge Certificate", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5231001.pdf" },
  { title: "Professional Skills Certificate", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5231035.pdf" },
  { title: "Professional Skills Certificate", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5231042.pdf" },
  { title: "Professional Skills Certificate", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5231043.pdf" },
  { title: "Professional Skills Certificate", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5231044.pdf" },
  { title: "Professional Skills Certificate", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5231048.pdf" },
  { title: "Professional Skills Certificate", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5231050.pdf" },
  { title: "Professional Skills Certificate", issuer: "TCS iON", file: "SHUBHAM_SURAVASE_5231051.pdf" },
  { title: "Yuva AI for All", issuer: "NASSCOM · FutureSkills Prime", file: "Shubhm_Survase_129968.pdf", thumbnail: "Shubhm_Survase_129968_page-0001.jpg" }
];

const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 }
};

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div
        className="mx-auto max-w-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        variants={reveal}
      >
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-cyan-300">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">{title}</h2>
        </div>
        {children}
      </motion.div>
    </section>
  );
}

function ParticleBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        left: `${(index * 37) % 100}%`,
        top: `${(index * 23) % 96}%`,
        delay: `${(index % 9) * 0.8}s`,
        duration: `${10 + (index % 6)}s`
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(20,184,166,0.18),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(245,158,11,0.16),transparent_26%),radial-gradient(circle_at_50%_90%,rgba(244,63,94,0.10),transparent_28%)] dark:bg-[radial-gradient(circle_at_18%_20%,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(245,158,11,0.12),transparent_26%),radial-gradient(circle_at_50%_90%,rgba(16,185,129,0.10),transparent_28%)]" />
      {particles.map((particle, index) => (
        <span
          key={index}
          className="particle"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration: particle.duration
          }}
        />
      ))}
    </div>
  );
}

function TypingTitle({ text }) {
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisibleText(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 42);

    return () => window.clearInterval(timer);
  }, [text]);

  return <span className="typing-caret pr-1">{visibleText}</span>;
}

function Header({ isDark, setIsDark }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-white/72 backdrop-blur-xl dark:bg-slate-950/68">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="text-base font-extrabold text-slate-950 dark:text-white">
          Shubham<span className="text-teal-600 dark:text-cyan-300">.</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-700 transition hover:text-teal-700 dark:text-slate-200 dark:hover:text-cyan-300"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle color theme"
            onClick={() => setIsDark((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:border-teal-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {isDark ? <FiSun /> : <FiMoon />}
          </button>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto grid max-w-6xl gap-3">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen px-4 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/10 px-4 py-2 text-sm font-semibold text-teal-700 dark:text-cyan-200">
            <FiBriefcase /> Open to entry-level software roles
          </p>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.08] tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <div className="mt-5 max-w-3xl text-lg font-semibold leading-8 text-teal-700 dark:text-cyan-200 sm:text-2xl sm:leading-9">
            <TypingTitle text={profile.title} />
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300 sm:text-xl">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/CV_SHUBHM_2026.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-glass transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-cyan-300 dark:text-slate-950 dark:hover:bg-cyan-200"
            >
              <FiDownload /> Download Resume
            </a>
            <a
              href="#resume"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-400/50 bg-teal-500/10 px-6 py-3 text-sm font-bold text-teal-800 transition hover:-translate-y-0.5 hover:border-teal-500 dark:text-cyan-100"
            >
              <FiEye /> View Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/70 px-6 py-3 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-white"
            >
              <FiCode /> View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-300 bg-amber-100/70 px-6 py-3 text-sm font-bold text-amber-950 transition hover:-translate-y-0.5 hover:border-amber-500 dark:border-amber-400/40 dark:bg-amber-300/10 dark:text-amber-100"
            >
              <FiSend /> Contact Me
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full glass text-slate-800 transition hover:text-teal-700 dark:text-slate-100">
              <FiLinkedin />
            </a>
            <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full glass text-slate-800 transition hover:text-teal-700 dark:text-slate-100">
              <FiGithub />
            </a>
            <a aria-label="Email" href={`mailto:${profile.email}`} className="grid h-11 w-11 place-items-center rounded-full glass text-slate-800 transition hover:text-teal-700 dark:text-slate-100">
              <FiMail />
            </a>
            <a aria-label="Phone" href={`tel:${profile.phone.replace(/\s/g, "")}`} className="grid h-11 w-11 place-items-center rounded-full glass text-slate-800 transition hover:text-teal-700 dark:text-slate-100">
              <FiPhone />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="glass relative mx-auto w-full max-w-md rounded-[2rem] p-6 shadow-glass"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-cyan-200">Developer Profile</span>
              <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.8)]" />
            </div>
            <div className="relative mb-6 overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/5">
              <img
                src="/assets/shubham-profile.jpeg"
                alt="Portrait of Shubham G. Survase"
                className="aspect-[4/5] w-full object-cover object-[center_18%]"
                loading="eager"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent p-4">
                <p className="text-xl font-bold">{profile.name}</p>
                <p className="mt-1 text-sm text-cyan-100">MERN Stack Developer</p>
              </div>
            </div>
            <div className="space-y-5">
              {["React.js", "Node.js", "MongoDB", "JavaScript"].map((item, index) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/6 p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span>{item}</span>
                    <span className="text-cyan-200">{88 - index * 4}%</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-300"
                      initial={{ width: 0 }}
                      animate={{ width: `${88 - index * 4}%` }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.12 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      emailjs.send(serviceId, templateId, form, { publicKey }).then(
        () => setStatus("Message sent successfully."),
        () => setStatus("Email service is unavailable. Please use the email link.")
      );
      return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app.");
  };

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-5 shadow-glass sm:p-6">
      <div className="grid gap-4">
        <input
          required
          name="name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          placeholder="Name"
          className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-slate-950 outline-none transition focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white"
        />
        <input
          required
          type="email"
          name="email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          placeholder="Email"
          className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-slate-950 outline-none transition focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white"
        />
        <textarea
          required
          name="message"
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="Message"
          rows="5"
          className="resize-none rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-slate-950 outline-none transition focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white"
        />
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 font-bold text-white transition hover:bg-teal-700 dark:bg-cyan-300 dark:text-slate-950 dark:hover:bg-cyan-200">
          <FiSend /> Send
        </button>
        {status && <p className="text-sm text-slate-600 dark:text-slate-300">{status}</p>}
      </div>
    </form>
  );
}

function CertificateGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certificate) => (
          <article key={certificate.file} className="glass group overflow-hidden rounded-2xl shadow-glass">
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
              {certificate.thumbnail ? (
                <img src={`/certificates/${certificate.thumbnail}`} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              ) : (
                <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.34),transparent_30%),linear-gradient(135deg,#0f172a,#164e63)] text-cyan-200">
                  <FiAward className="text-6xl" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700 dark:text-cyan-300">{certificate.issuer}</p>
              <h3 className="mt-2 min-h-12 text-lg font-bold leading-6 text-slate-950 dark:text-white">{certificate.title}</h3>
              <button type="button" onClick={() => setSelected(certificate)} className="mt-5 inline-flex items-center gap-2 rounded-xl border border-teal-500/40 bg-teal-500/10 px-4 py-2.5 text-sm font-bold text-teal-800 transition hover:bg-teal-600 hover:text-white dark:text-cyan-200 dark:hover:bg-cyan-300 dark:hover:text-slate-950">
                <FiEye /> View certificate
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`${selected.title} certificate`}>
          <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-700">
              <div>
                <h3 className="font-bold text-slate-950 dark:text-white">{selected.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{selected.issuer}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close certificate preview" className="grid h-10 w-10 place-items-center rounded-full text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"><FiX /></button>
            </div>
            <div className="min-h-0 flex-1 bg-slate-100 p-2 dark:bg-slate-950">
              {selected.image ? (
                <img src={`/certificates/${selected.file}`} alt={`${selected.title} certificate`} className="mx-auto max-h-[76vh] w-auto max-w-full object-contain" />
              ) : (
                <iframe title={`${selected.title} certificate`} src={`/certificates/${selected.file}#view=FitH`} className="h-[76vh] w-full bg-white" />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen text-slate-900 dark:text-slate-100">
      <motion.div className="fixed left-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-teal-500 via-cyan-400 to-amber-400" style={{ scaleX }} />
      <ParticleBackground />
      <Header isDark={isDark} setIsDark={setIsDark} />
      <Hero />

      <Section id="about" eyebrow="About Me" title="Focused on practical software development">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr]">
          <p className="glass rounded-2xl p-6 text-lg leading-9 text-slate-700 shadow-glass dark:text-slate-300">
            Detail-oriented Computer Science graduate seeking an entry-level role in software development or IT services.
            Strong foundation in programming, web development, and database management. Quick learner, adaptable, and eager
            to contribute to organizational growth while continuously enhancing technical skills.
          </p>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {["MERN Stack", "Full-stack Basics", "Placement Ready"].map((item) => (
              <div key={item} className="glass rounded-2xl p-5 shadow-glass">
                <FiCode className="mb-3 text-2xl text-teal-600 dark:text-cyan-300" />
                <p className="font-bold text-slate-950 dark:text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="education" eyebrow="Education" title="Academic background">
        <div className="grid gap-5 md:grid-cols-3">
          {education.map((item) => (
            <article key={item.degree} className="glass rounded-2xl p-6 shadow-glass">
              <FiBookOpen className="mb-5 text-3xl text-teal-600 dark:text-cyan-300" />
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">{item.degree}</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">{item.institute}</p>
              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-semibold dark:border-slate-700">
                <span>{item.score}</span>
                <span>{item.year}</span>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="Skills" title="Technical toolkit">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group) => (
            <article key={group.group} className="glass rounded-2xl p-6 shadow-glass">
              <h3 className="mb-5 text-xl font-bold text-slate-950 dark:text-white">{group.group}</h3>
              <div className="space-y-5">
                {group.items.map(([name, value]) => (
                  <div key={name}>
                    <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                      <span>{name}</span>
                      <span className="text-teal-700 dark:text-cyan-300">{value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-teal-500 via-cyan-400 to-amber-400"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Selected work">
        <article className="glass overflow-hidden rounded-2xl shadow-glass lg:grid lg:grid-cols-[0.95fr_1.05fr]">
          <img
            src="/assets/voice-assistant-project.png"
            alt="Voice-Based Virtual Assistant project interface preview"
            className="h-full min-h-72 w-full object-cover"
            loading="lazy"
          />
          <div className="p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white">Voice-Based Virtual Assistant</h3>
            <ul className="mt-5 space-y-3 text-slate-700 dark:text-slate-300">
              <li>Developed a voice-enabled virtual assistant web application using MERN Stack.</li>
              <li>Implemented user command processing and predefined task execution.</li>
              <li>Designed an interactive UI for real-time user responses.</li>
              <li>Improved understanding of full-stack development, event handling, and API integration.</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {["MongoDB", "Express.js", "React.js", "Node.js"].map((tech) => (
                <span key={tech} className="rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-sm font-semibold text-teal-700 dark:text-cyan-200">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-bold text-white dark:bg-white dark:text-slate-950">
                <FiGithub /> GitHub
              </a>
              <a href={projectLinks.voiceAssistantDemo} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-bold text-slate-900 dark:border-slate-700 dark:text-white">
                <FiExternalLink /> Live Demo
              </a>
            </div>
          </div>
        </article>
      </Section>

      <Section id="resume" eyebrow="Resume" title="View my complete profile">
        <div className="glass overflow-hidden rounded-3xl shadow-glass">
          <div className="flex flex-col gap-5 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 dark:border-slate-700">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-500/15 text-2xl text-teal-700 dark:text-cyan-300">
                <FiFileText />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">Shubham Survase — Resume</h3>
                <p className="mt-1 text-base text-slate-600 dark:text-slate-300">Preview the PDF here or save a copy for later.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/CV_SHUBHM_2026.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-800 transition hover:border-teal-500 dark:border-slate-600 dark:text-white">
                <FiEye /> Open full screen
              </a>
              <a href="/CV_SHUBHM_2026.pdf" download className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700 dark:bg-cyan-300 dark:text-slate-950 dark:hover:bg-cyan-200">
                <FiDownload /> Download PDF
              </a>
            </div>
          </div>
          <div className="bg-slate-200 p-3 sm:p-5 dark:bg-slate-900">
            <iframe
              title="Shubham Survase resume PDF preview"
              src="/CV_SHUBHM_2026.pdf#view=FitH"
              className="h-[560px] w-full rounded-xl bg-white shadow-lg sm:h-[720px]"
            >
              <a href="/CV_SHUBHM_2026.pdf">Open the resume PDF</a>
            </iframe>
          </div>
        </div>
      </Section>

      <Section id="certifications" eyebrow="Certifications" title="Additional learning">
        <p className="-mt-5 mb-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">A selection of completed learning credentials. Each certificate is available to view directly on this site.</p>
        <CertificateGallery />
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's connect">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass rounded-2xl p-6 shadow-glass">
            <div className="space-y-5">
              <a href={`https://maps.google.com/?q=${encodeURIComponent(profile.location)}`} target="_blank" rel="noreferrer" className="flex gap-3 text-slate-700 dark:text-slate-300">
                <FiMapPin className="mt-1 shrink-0 text-teal-600 dark:text-cyan-300" /> {profile.location}
              </a>
              <a href={`mailto:${profile.email}`} className="flex gap-3 text-slate-700 dark:text-slate-300">
                <FiMail className="mt-1 shrink-0 text-teal-600 dark:text-cyan-300" /> {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex gap-3 text-slate-700 dark:text-slate-300">
                <FiPhone className="mt-1 shrink-0 text-teal-600 dark:text-cyan-300" /> {profile.phone}
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <footer className="border-t border-slate-200 px-4 py-8 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400 sm:flex-row">
          <p>© 2026 Shubham G. Survase. Built with React, Tailwind CSS, and Framer Motion.</p>
          <div className="flex gap-4 text-lg">
            <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /></a>
            <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><FiGithub /></a>
            <a aria-label="Email" href={`mailto:${profile.email}`}><FiMail /></a>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-teal-600 text-white shadow-glass transition hover:bg-teal-700 dark:bg-cyan-300 dark:text-slate-950"
        >
          <FiArrowUp />
        </button>
      )}
    </main>
  );
}
