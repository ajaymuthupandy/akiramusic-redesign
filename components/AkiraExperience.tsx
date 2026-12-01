"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#classes" },
  { label: "For you", href: "#groups" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const programs = [
  { name: "Acoustic Guitar", text: "Chords, strumming, rhythm and the songs you love.", image: "/images/gallery/VIGNESHFOTOS7467.webp", position: "center 65%" },
  { name: "Classical Guitar", text: "Fingerstyle technique, notation and musical discipline.", image: "/images/gallery/VIGNESHFOTOS7232.webp", position: "center" },
  { name: "Piano", text: "Melody, scales and repertoire with a strong foundation.", image: "/images/gallery/VIGNESHFOTOS7204.webp", position: "center" },
  { name: "Keyboard", text: "Chords, beats and practical playing from day one.", image: "/images/gallery/VIGNESHFOTOS7211.webp", position: "center" },
  { name: "Violin", text: "Posture, bowing and expression through guided training.", image: "/images/gallery/VIGNESHFOTOS7172.webp", position: "center" },
  { name: "Western Vocals", text: "Pitch, breathing, voice control and confident performance.", image: "/images/gallery/VIGNESHFOTOS7206.webp", position: "center" },
];

const gallery = [
  { src: "/images/gallery/VIGNESHFOTOS7172.webp", alt: "Akira violin student performing on stage" },
  { src: "/images/gallery/VIGNESHFOTOS7189.webp", alt: "Akira Music Academy student performance" },
  { src: "/images/gallery/VIGNESHFOTOS7204.webp", alt: "Music student performing at an Akira event" },
  { src: "/images/gallery/VIGNESHFOTOS7205.webp", alt: "Akira academy musician on stage" },
  { src: "/images/gallery/VIGNESHFOTOS7206.webp", alt: "Student performing at Akira Music Academy" },
  { src: "/images/gallery/VIGNESHFOTOS7211.webp", alt: "Live performance by an Akira music student" },
  { src: "/images/gallery/VIGNESHFOTOS7232.webp", alt: "Akira Music Academy stage performance" },
];

const groups = [
  { name: "For adults", title: "Your pace. Your music.", text: "Practical, enjoyable classes built around your goals.", image: "/images/gallery/VIGNESHFOTOS7189.webp", position: "center" },
  { name: "For kids", title: "Play. Learn. Grow.", text: "Fun lessons that build rhythm, focus and confidence.", image: "/images/gallery/VIGNESHFOTOS7205.webp", position: "center" },
  { name: "For teens", title: "Skill meets expression.", text: "Structured training for technique, timing and performance.", image: "/images/gallery/VIGNESHFOTOS7211.webp", position: "center" },
];

const testimonials = [
  { quote: "My son loves his piano and guitar lessons. His teachers truly care, and I can see his confidence growing.", name: "Louise Flores", role: "Parent", image: "/images/gallery/VIGNESHFOTOS7189.webp" },
  { quote: "The academy gives children everything they need: thoughtful guidance, useful materials and a team ready to help.", name: "Diana Jones", role: "Parent", image: "/images/gallery/VIGNESHFOTOS7204.webp" },
  { quote: "His guitar teacher makes learning fun and shares not just knowledge, but a real passion for music.", name: "Martin Wood", role: "Parent", image: "/images/gallery/VIGNESHFOTOS7232.webp" },
];

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={direction === "left" ? "flip" : ""}>
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function VinylSculpture() {
  const reduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: -10, y: -18 });

  return (
    <div
      className="vinyl-stage"
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType === "touch") return;
        const box = event.currentTarget.getBoundingClientRect();
        setTilt({ x: ((event.clientY - box.top) / box.height - 0.5) * -20, y: ((event.clientX - box.left) / box.width - 0.5) * 24 });
      }}
      onPointerLeave={() => setTilt({ x: -10, y: -18 })}
      aria-hidden="true"
    >
      <motion.div className="vinyl-object" animate={{ rotateX: tilt.x, rotateY: tilt.y }} transition={{ type: "spring", stiffness: 90, damping: 18 }}>
        <div className="vinyl-disc">
          <div className="vinyl-label"><span>AKIRA</span><i /></div>
        </div>
        <div className="vinyl-shadow" />
      </motion.div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navigation.map((item) => document.getElementById(item.href.slice(1))).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-25% 0px -65% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="logo-link" aria-label="Akira Music Academy home" onClick={() => setOpen(false)}>
          <Image src="/images/akira-logo.png" width={151} height={149} alt="Akira Music Academy" priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className={active === item.href.slice(1) ? "active" : ""} aria-current={active === item.href.slice(1) ? "page" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">Book a trial <Arrow /></a>
        <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
            {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<Arrow /></a>)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function ProgramExplorer() {
  const [selected, setSelected] = useState(0);
  const [direction, setDirection] = useState(1);
  const panel = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const program = programs[selected];
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start end", "end start"] });
  const spring = { stiffness: 110, damping: 24, mass: 0.45 };
  const panelScale = useSpring(useTransform(scrollYProgress, [0, 0.35, 0.72, 1], [0.96, 1, 1, 0.985]), spring);
  const panelRotate = useSpring(useTransform(scrollYProgress, [0, 0.35, 0.72, 1], [5, 0, 0, -2]), spring);
  const panelOpacity = useTransform(scrollYProgress, [0, 0.22, 0.8, 1], [0.55, 1, 1, 0.82]);
  const imageScale = useSpring(useTransform(scrollYProgress, [0, 0.42, 0.75, 1], [0.92, 1, 1, 0.96]), spring);
  const selectProgram = (index: number) => {
    if (index === selected) return;
    setDirection(index > selected ? 1 : -1);
    setSelected(index);
  };
  const slideVariants = {
    enter: (slideDirection: number) => ({ x: slideDirection > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (slideDirection: number) => ({ x: slideDirection > 0 ? "-65%" : "65%", opacity: 0 }),
  };

  return (
    <div className="program-explorer" data-reveal>
      <div className="program-list" role="tablist" aria-label="Music programs">
        {programs.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls="program-panel"
            className={selected === index ? "selected" : ""}
            onClick={() => selectProgram(index)}
            onMouseEnter={() => selectProgram(index)}
            onFocus={() => selectProgram(index)}
          >
            <span>{item.name}</span><Arrow />
          </button>
        ))}
      </div>
      <motion.div
        ref={panel}
        className="program-panel"
        id="program-panel"
        role="tabpanel"
        style={reduceMotion ? undefined : { scale: panelScale, rotateX: panelRotate, opacity: panelOpacity }}
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={program.name}
            className="program-panel-inner"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={reduceMotion ? { duration: 0 } : { x: { type: "spring", stiffness: 190, damping: 25 }, opacity: { duration: 0.2 } }}
          >
            <motion.div className="program-image" style={reduceMotion ? undefined : { scale: imageScale }}>
              <Image src={program.image} alt={`${program.name} at Akira Music Academy`} fill sizes="(max-width: 800px) 800px, 1000px" style={{ objectPosition: program.position }} />
            </motion.div>
            <div className="program-copy"><h3>{program.name}</h3><p>{program.text}</p><a href="#contact">Try this program <Arrow /></a></div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((value) => value === null ? 0 : (value + 1) % gallery.length);
      if (event.key === "ArrowLeft") setActive((value) => value === null ? 0 : (value - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); };
  }, [active]);

  return (
    <>
      <div className="gallery-grid" data-reveal>
        {gallery.map((image, index) => (
          <button key={image.src} type="button" className={`gallery-item gallery-item-${index + 1}`} onClick={() => setActive(index)} aria-label={`Open image: ${image.alt}`}>
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 600px, 900px" />
            <span className="gallery-open">View <Arrow /></span>
          </button>
        ))}
        <a className="gallery-cta" href="#contact"><span>Ready to<br />take the stage?</span><Arrow /></a>
      </div>
      <AnimatePresence>
        {active !== null && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <button className="lightbox-close" type="button" onClick={() => setActive(null)} aria-label="Close gallery" autoFocus>×</button>
            <button className="lightbox-arrow prev" type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setActive((active - 1 + gallery.length) % gallery.length); }}><Arrow direction="left" /></button>
            <motion.div className="lightbox-image" key={gallery[active].src} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} onClick={(event) => event.stopPropagation()}>
              <Image src={gallery[active].src} alt={gallery[active].alt} fill sizes="90vw" />
            </motion.div>
            <button className="lightbox-arrow next" type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setActive((active + 1) % gallery.length); }}><Arrow /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const testimonial = testimonials[active];
  const move = (direction: number) => setActive((current) => (current + direction + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 2000);
    return () => window.clearInterval(interval);
  }, [paused, reduceMotion]);

  return (
    <div
      className="testimonial-layout"
      data-reveal
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setPaused(false); }}
      onFocus={() => setPaused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
    >
      <div className="testimonial-copy">
        <h2>Learning that<br />stays with you.</h2>
        <AnimatePresence mode="wait">
          <motion.figure key={testimonial.name} initial={{ opacity: 0, x: reduceMotion ? 0 : 35 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduceMotion ? 0 : -25 }} transition={{ duration: reduceMotion ? 0 : 0.3 }}>
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>{testimonial.name}<span>{testimonial.role}</span></figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="carousel-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial"><Arrow direction="left" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next testimonial"><Arrow /></button>
        </div>
      </div>
      <div className="testimonial-visual">
        <div className="testimonial-orbit" aria-hidden="true"><span>♪</span><span>♫</span><span>♪</span></div>
        <AnimatePresence mode="wait">
          <motion.div className="testimonial-portrait" key={testimonial.image} initial={{ opacity: 0, x: reduceMotion ? 0 : 70 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduceMotion ? 0 : -55 }} transition={{ duration: reduceMotion ? 0 : 0.35 }}>
            <Image src={testimonial.image} alt="Akira Music Academy student performance" fill sizes="(max-width: 700px) 600px, 900px" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function EnquiryForm() {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello Akira Music Academy, I'm ${data.get("name")}. I'm interested in ${data.get("program")}. My phone number is ${data.get("phone")}.`;
    window.open(`https://wa.me/919789051150?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required maxLength={40} /></label>
      <label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required maxLength={16} /></label>
      <label>Program<select name="program" required defaultValue=""><option value="" disabled>Choose a program</option>{programs.map((program) => <option key={program.name}>{program.name}</option>)}</select></label>
      <button type="submit" className="button button-primary">Enquire on WhatsApp <Arrow /></button>
    </form>
  );
}

export default function AkiraExperience() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const context = gsap.context(() => {
      gsap.from(".hero-title .line > span", { yPercent: 110, duration: 1, stagger: 0.12, ease: "power4.out" });
      gsap.from(".hero-intro, .hero-actions", { opacity: 0, y: 18, duration: 0.7, delay: 0.45, stagger: 0.1, ease: "power3.out" });
      gsap.to(".hero-media", { opacity: 0.65, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.7 } });
      gsap.from(".programs-section .section-heading h2", { y: 42, opacity: 0, duration: 0.65, ease: "power3.out", scrollTrigger: { trigger: "#classes", start: "top 78%", once: true } });
      gsap.from(".program-list button", { x: -42, opacity: 0, duration: 0.5, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".program-list", start: "top 88%", once: true } });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, { opacity: 0, y: 24, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
      });
    }, root);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => context.revert();
  }, []);

  return (
    <div ref={root}>
      <Header />
      <main>
        <section id="home" className="frame hero-section" aria-labelledby="hero-title">
          <div className="hero-media"><Image src="/images/gallery/VIGNESHFOTOS7172.webp" alt="Akira violin student performing on stage" fill priority sizes="(max-width: 600px) 1200px, 100vw" /></div>
          <div className="hero-content">
            <h1 id="hero-title" className="hero-title"><span className="line"><span>Start with</span></span><span className="line accent"><span>a note.</span></span></h1>
            <p className="hero-intro">Western classical and contemporary music,<br />taught your way.</p>
            <div className="hero-actions"><a className="button button-primary" href="#classes">Find your program <Arrow /></a><a className="text-link" href="#about">Discover Akira <Arrow /></a></div>
          </div>
          <VinylSculpture />
          <div className="hero-proof"><strong>20 years</strong><span>of music education</span></div>
        </section>

        <section id="about" className="frame section-light about-section" aria-labelledby="about-title">
          <div className="about-layout">
            <div className="about-image" data-reveal><Image src="/images/gallery/VIGNESHFOTOS7467.webp" alt="Akira classical guitar student in performance" fill sizes="(max-width: 800px) 100vw, 45vw" /></div>
            <div className="about-copy" data-reveal>
              <h2 id="about-title">A foundation for<br />every musician.</h2>
              <p>Akira Music Academy specialises in Western classical, rock and pop. Learn for enjoyment, performance or professional growth.</p>
              <div className="about-tags"><span>In Chennai</span><span>Online worldwide</span><span>All levels</span></div>
              <div className="academy-facts"><div><strong>20+</strong><span>Years</span></div><div><strong>3000+</strong><span>Students</span></div><div><strong>100+</strong><span>Grade certified</span></div></div>
              <a className="text-link dark" href="#contact">Meet your music teacher <Arrow /></a>
            </div>
          </div>
        </section>

        <section id="classes" className="frame section-dark programs-section" aria-labelledby="programs-title">
          <div className="section-heading" data-reveal><h2 id="programs-title">Choose your instrument.</h2><p>Structured lessons. Supportive teachers.<br />Music you want to play.</p></div>
          <ProgramExplorer />
        </section>

        <section id="groups" className="frame section-light groups-section" aria-labelledby="groups-title">
          <div className="section-heading compact" data-reveal><h2 id="groups-title">Music for every stage.</h2><p>One academy. A learning path that grows with you.</p></div>
          <div className="groups-grid" data-reveal>
            {groups.map((group) => (
              <a href="#contact" className="group-card" key={group.name}>
                <div className="group-image"><Image src={group.image} alt={group.name} fill sizes="(max-width: 700px) 800px, 900px" style={{ objectPosition: group.position }} /><span>{group.name}</span></div>
                <div className="group-copy"><h3>{group.title}</h3><p>{group.text}</p></div>
              </a>
            ))}
          </div>
        </section>

        <section id="gallery" className="frame section-dark gallery-section" aria-labelledby="gallery-title">
          <div className="section-heading compact" data-reveal><h2 id="gallery-title">Made at Akira.</h2><p>Real students. Real stages. Real progress.</p></div>
          <GalleryGrid />
        </section>

        <section id="stories" className="frame stories-section" aria-label="Parent testimonials">
          <div className="stories-background"><Image src="/images/gallery/VIGNESHFOTOS7205.webp" alt="" fill sizes="(max-width: 600px) 1200px, 100vw" /></div>
          <Testimonials />
        </section>

        <section id="contact" className="contact-section section-light" aria-labelledby="contact-title">
          <div className="contact-layout">
            <div className="contact-copy" data-reveal>
              <h2 id="contact-title">Your first note<br />starts here.</h2>
              <p>Visit our Thiruvanmiyur academy or learn online from anywhere.</p>
              <div className="contact-benefits">
                <div><span>♪</span><p><strong>Learn your way</strong><small>Online or in person</small></p></div>
                <div><span>♫</span><p><strong>Made for you</strong><small>Every age and level</small></p></div>
                <div><span>♩</span><p><strong>Take the stage</strong><small>Performance opportunities</small></p></div>
              </div>
              <div className="contact-links"><a href="tel:+919789051150">+91 97890 51150 <Arrow /></a><a href="mailto:academyakira@gmail.com">academyakira@gmail.com <Arrow /></a><a href="https://maps.google.com/?q=Akira+Music+Academy+Thiruvanmiyur+Chennai" target="_blank" rel="noreferrer">11/9, E 4th Main Rd, Kamaraj Nagar,<br />Thiruvanmiyur, Chennai 600041 <Arrow /></a></div>
            </div>
            <div className="contact-image"><Image src="/images/gallery/VIGNESHFOTOS7206.webp" alt="Akira Music Academy student performance" fill sizes="900px" /></div>
            <div className="form-wrap" data-reveal><h3>Let’s find your program.</h3><EnquiryForm /><p className="hours">Mon, Wed, Fri: 4–8pm <span>·</span> Sat–Sun: 10am–1pm</p></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a href="#home" className="footer-brand" aria-label="Back to home"><Image src="/images/akira-logo.png" width={151} height={149} alt="" /><span>Akira Music Academy</span></a>
          <nav aria-label="Footer navigation">{navigation.slice(1).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
          <div className="social-links"><a href="https://www.instagram.com/akiramusicacademy/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/akiramusicacademy/" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.youtube.com/channel/UCp3LLn4ZjBkfISrY8BwywbA" target="_blank" rel="noreferrer">YouTube</a></div>
        </div>
        <div className="footer-bottom"><span>© Akira Music Academy. All rights reserved.</span><span>Western classical artistry.</span></div>
      </footer>
    </div>
  );
}
