import { useEffect, useRef, useState, useMemo } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  Shield,
  Zap,
  Globe,
  ArrowRight,
  ChevronRight,
  Cpu,
  FileCheck,
  Hash,
  Menu,
  X,
  Mail,
  Layers,
  FlaskConical,
  CheckCircle2,
  Building2,
  Server,
  Microscope,
} from "lucide-react";
import { SiLinkedin, SiWhatsapp, SiInstagram } from "react-icons/si";
import arthauraLogo from "@assets/Arthaura_F2-removebg-preview_(2)_1772649296027.png";
import adityaPhoto from "@assets/Aditya_Shelar_1772347995183.jpeg";
import vimarshPhoto from "@assets/Vimarsh_Mane_1772347995180.jpeg";
import sujalPhoto from "@assets/Sujal_Kapale_1772347995182.jpeg";

const TIMING = {
  micro: 0.12,
  standard: 0.3,
  reveal: 0.85,
  revealSlow: 1.0,
  staggerCard: 0.08,
} as const;

const EASE_REVEAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_SMOOTH: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return scrolled;
}

function useScrollProgress() {
  const progress = useMotionValue(0);
  useEffect(() => {
    const fn = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      progress.set(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, [progress]);
  return progress;
}

function useSmoothAnchor(reducedMotion: boolean) {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      if (reducedMotion) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [reducedMotion]);
}

function ScrollProgressBar() {
  const reducedMotion = usePrefersReducedMotion();
  const progress = useScrollProgress();
  const scaleX = useSpring(progress, reducedMotion ? { stiffness: 1000, damping: 100 } : { stiffness: 100, damping: 30 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left pointer-events-none"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
      }}
      data-testid="scroll-progress"
    />
  );
}

function FadeInUp({
  children,
  delay = 0,
  className = "",
  y = 28,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : reducedMotion ? { opacity: 0 } : { opacity: 0, y }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { duration: TIMING.reveal, delay, ease: EASE_REVEAL }
      }
      className={className}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}

function StaggeredCard({
  children,
  index,
  className = "",
}: {
  children: React.ReactNode;
  index: number;
  className?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-60px" });
  const [hasRevealed, setHasRevealed] = useState(false);

  useEffect(() => {
    if (inView && !hasRevealed) setHasRevealed(true);
  }, [inView, hasRevealed]);

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : reducedMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.97 }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : {
              duration: TIMING.revealSlow,
              delay: inView ? index * TIMING.staggerCard : 0,
              ease: EASE_REVEAL,
            }
      }
      className={`${className} ${hasRevealed ? "" : "shimmer-card"}`}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}

function ParallaxGlow({
  color,
  size,
  x,
  y,
  opacity = 0.15,
  speed = 0.3,
}: {
  color: string;
  size: number;
  x: string;
  y: string;
  opacity?: number;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const yOffset = useTransform(scrollY, (v) => v * speed * -0.15);
  const smoothY = useSpring(yOffset, { stiffness: 40, damping: 20 });
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      ref={ref}
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: color,
        filter: `blur(${size * 0.6}px)`,
        opacity,
        x: "-50%",
        y: reducedMotion ? "-50%" : smoothY,
        willChange: "transform",
      }}
    />
  );
}

function NavLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="nav-link-hover text-sm font-medium relative py-1"
      style={{ color: "rgba(232,240,238,0.6)" }}
      data-testid={`link-nav-${label.toLowerCase()}`}
    >
      {label}
      <span
        className="nav-underline absolute left-0 -bottom-0.5 h-[1.5px] w-0 rounded-full"
        style={{ background: "#00F5D4" }}
      />
    </a>
  );
}

function HoverIconWrap({
  children,
  accentColor = "#00F5D4",
}: {
  children: React.ReactNode;
  accentColor?: string;
}) {
  return (
    <motion.div
      className="icon-hover-container"
      whileHover={{ scale: 1.12, rotate: 2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      style={
        {
          "--icon-accent": accentColor,
          willChange: "transform",
        } as React.CSSProperties
      }
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const scrolled = useScrolled();
  const reducedMotion = usePrefersReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLayer, setActiveLayer] = useState(0);
  const [userClickedLayer, setUserClickedLayer] = useState(false);
  const heroRef = useRef(null);
  const buildSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, 80]
  );

  const { scrollYProgress: buildScrollProgress } = useScroll({
    target: buildSectionRef,
    offset: ["start end", "end start"],
    layoutEffect: false,
  });

  useMotionValueEvent(buildScrollProgress, "change", (v) => {
    if (userClickedLayer) return;
    if (v < 0.35) setActiveLayer(0);
    else if (v < 0.55) setActiveLayer(1);
    else setActiveLayer(2);
  });

  useEffect(() => {
    if (!userClickedLayer) return;
    const timer = setTimeout(() => setUserClickedLayer(false), 1500);
    return () => clearTimeout(timer);
  }, [userClickedLayer]);

  useSmoothAnchor(reducedMotion);

  const navLinks = useMemo(
    () => [
      { label: "Home", href: "#hero" },
      { label: "About", href: "#about" },
      { label: "IGRIX", href: "/igrix" },

      { label: "Team", href: "#team" },
      { label: "Contact", href: "/contact" },
    ],
    []
  );

  const pillars = useMemo(
    () => [
      {
        icon: Layers,
        title: "Full-Stack Thinking",
        description:
          "We don't solve one layer of the AI problem. We think from the application layer down to the hardware substrate — because the gaps in AI exist at every level and a partial solution is no solution at all.",
        accent: "#00F5D4",
      },
      {
        icon: Shield,
        title: "Governance by Architecture",
        description:
          "Compliance, auditability, and control are not features we add to our systems. They are the structure our systems are built on. Every product Arthaura ships is designed for the most demanding regulatory environments on earth.",
        accent: "#7B61FF",
      },
      {
        icon: FlaskConical,
        title: "Research-Led",
        description:
          "Our products are expressions of original research — not adoptions of existing frameworks. We hold proprietary research across AI model optimisation and benchmarking that informs every system we deploy.",
        accent: "#00D9FF",
      },
      {
        icon: CheckCircle2,
        title: "Validation Before Claims",
        description:
          "We operate in selected verticals with ongoing real-world validation before we scale. One claim backed by live deployment is worth more than ten backed by slides.",
        accent: "#9D4EDD",
      },
    ],
    []
  );

  const founders = useMemo(
    () => [
      {
        name: "Aditya Shelar",
        role: "Founder",
        photo: adityaPhoto,
        accent: "#00F5D4",
        linkedin: "https://www.linkedin.com/in/aditya-shelar-842b45227/",
      },
      {
        name: "Vimarsh Mane",
        role: "Co-Founder",
        photo: vimarshPhoto,
        accent: "#7B61FF",
        linkedin: "https://www.linkedin.com/in/vimarsh-m-251999251/",
      },
      {
        name: "Sujal Kapale",
        role: "Co-Founder",
        photo: sujalPhoto,
        accent: "#00D9FF",
        linkedin: "https://www.linkedin.com/in/sujalkapale/",
      },
    ],
    []
  );

  const heroDelays = reducedMotion
    ? { eyebrow: 0, h1: 0, sub: 0, ctas: 0 }
    : { eyebrow: 0.2, h1: 0.45, sub: 0.65, ctas: 0.85 };

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{
        background: "#05070D",
        color: "#E8F0EE",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <ScrollProgressBar />

      {/* NAV */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 nav-header-transition ${scrolled ? "nav-header-scrolled" : "nav-header-top"}`}
        data-testid="nav-header"
      >
        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-8 flex items-center justify-between h-16 sm:h-18 lg:h-20">
          <a
            href="#"
            className="flex items-center gap-3 group flex-shrink-0 relative z-10"
            data-testid="link-logo"
          >
            <img
              src={arthauraLogo}
              alt="Arthaura"
              className="h-10 sm:h-11 lg:h-12 w-auto object-contain"
              style={{ filter: "brightness(1.1)" }}
              data-testid="img-logo-nav"
            />
          </a>

          <nav
            className="hidden md:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            data-testid="nav-links"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                label={link.label}
                href={link.href}
              />
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 relative z-10">
            <a
              href="/contact"
              className="text-sm font-medium px-5 py-2 rounded-md nav-cta-button"
              data-testid="button-nav-contact"
            >
              Get In Touch
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-md"
            style={{ color: "#E8F0EE" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden mobile-menu-panel ${mobileOpen ? "mobile-menu-open" : "mobile-menu-closed"}`}
          style={{
            background: "rgba(5,7,13,0.98)",
            borderTop: "1px solid rgba(0,245,212,0.08)",
          }}
        >
          <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium py-2"
                style={{ color: "rgba(232,240,238,0.7)" }}
                onClick={() => setMobileOpen(false)}
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contact"
              className="text-sm font-semibold px-5 py-2.5 rounded-md text-center mt-2"
              style={{
                background: "linear-gradient(135deg, #00F5D4, #00D9FF)",
                color: "#05070D",
              }}
              onClick={() => setMobileOpen(false)}
              data-testid="button-mobile-contact"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        ref={heroRef}
        id="hero"
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ paddingTop: "64px" }}
        data-testid="section-hero"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,245,212,0.04) 0%, transparent 70%),
              radial-gradient(ellipse 60% 50% at 70% 30%, rgba(0,217,255,0.03) 0%, transparent 60%),
              radial-gradient(ellipse 50% 40% at 20% 60%, rgba(123,97,255,0.025) 0%, transparent 50%),
              linear-gradient(180deg, #05070D 0%, #0B0F1C 40%, #0E1324 70%, #05070D 100%)
            `,
          }}
        />

        <ParallaxGlow
          color="#00F5D4"
          size={800}
          x="55%"
          y="25%"
          opacity={0.05}
          speed={0.4}
        />
        <ParallaxGlow
          color="#7B61FF"
          size={600}
          x="12%"
          y="55%"
          opacity={0.06}
          speed={0.25}
        />
        <ParallaxGlow
          color="#00D9FF"
          size={500}
          x="82%"
          y="65%"
          opacity={0.04}
          speed={0.35}
        />

        <div className="hero-grid-texture absolute inset-0 pointer-events-none" />

        <div
          className="absolute pointer-events-none hero-headline-glow"
          style={{
            width: "clamp(400px, 50vw, 800px)",
            height: "clamp(200px, 25vw, 400px)",
            left: "50%",
            top: "38%",
            transform: "translate(-50%, -50%)",
          }}
        />

        <motion.div
          style={{
            opacity: reducedMotion ? 1 : heroOpacity,
            y: reducedMotion ? 0 : heroY,
            willChange: "transform, opacity",
          }}
          className="max-w-[1280px] w-full mx-auto px-6 lg:px-8 py-20 lg:py-24 relative z-10"
        >
          <div className="max-w-[960px] mx-auto text-center">
            <motion.div
              initial={
                reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0.01 }
                  : {
                      duration: 0.6,
                      delay: heroDelays.eyebrow,
                      ease: EASE_REVEAL,
                    }
              }
              className="flex items-center justify-center gap-3 mb-6 sm:mb-10"
            >
              <motion.div
                className="h-px"
                initial={{ width: 0 }}
                animate={{ width: 32 }}
                transition={
                  reducedMotion
                    ? { duration: 0.01 }
                    : {
                        duration: TIMING.revealSlow,
                        delay: heroDelays.eyebrow,
                        ease: EASE_REVEAL,
                      }
                }
                style={{ background: "rgba(0,245,212,0.5)" }}
              />
              <span
                className="text-[11px] font-semibold tracking-[0.28em] uppercase"
                style={{ color: "rgba(0,245,212,0.75)" }}
                data-testid="text-hero-eyebrow"
              >
                Foundational AI · Enterprise Intelligence
              </span>
              <motion.div
                className="h-px"
                initial={{ width: 0 }}
                animate={{ width: 32 }}
                transition={
                  reducedMotion
                    ? { duration: 0.01 }
                    : {
                        duration: TIMING.revealSlow,
                        delay: heroDelays.eyebrow,
                        ease: EASE_REVEAL,
                      }
                }
                style={{ background: "rgba(0,245,212,0.5)" }}
              />
            </motion.div>

            <motion.h1
              initial={
                reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0.01 }
                  : {
                      duration: TIMING.revealSlow,
                      delay: heroDelays.h1,
                      ease: EASE_REVEAL,
                    }
              }
              className="font-bold leading-[1.05] tracking-tight mb-8"
              style={{
                fontSize: "clamp(48px, 6.5vw, 72px)",
                background:
                  "linear-gradient(135deg, #E8F0EE 0%, #E8F0EE 40%, #00F5D4 70%, #00D9FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-0.03em",
                willChange: "transform, opacity",
              }}
              data-testid="text-hero-headline"
            >
              Intelligence built
              <br />
              from first principles.
            </motion.h1>

            <motion.p
              initial={
                reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0.01 }
                  : {
                      duration: TIMING.reveal,
                      delay: heroDelays.sub,
                      ease: "easeOut",
                    }
              }
              className="text-base sm:text-lg lg:text-xl mx-auto mb-10 sm:mb-14 leading-relaxed px-2 sm:px-0"
              style={{
                color: "rgba(232,240,238,0.55)",
                lineHeight: "1.75",
                maxWidth: "720px",
              }}
              data-testid="text-hero-subheading"
            >
              Arthaura builds AI infrastructure that makes intelligent systems
              trustworthy, governable, and ready for enterprise scale.
            </motion.p>

            <motion.div
              initial={
                reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0.01 }
                  : {
                      duration: 0.6,
                      delay: heroDelays.ctas,
                      ease: EASE_REVEAL,
                    }
              }
              className="flex flex-wrap justify-center gap-4"
            >
              <a
                href="#about"
                className="hero-cta-primary inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm"
                data-testid="button-hero-explore"
              >
                Explore Arthaura
                <ChevronRight size={16} />
              </a>
              <a
                href="/contact"
                className="hero-cta-ghost inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm"
                data-testid="button-hero-contact"
              >
                Get In Touch
              </a>
            </motion.div>
          </div>
        </motion.div>

        <div
          className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, #05070D)",
          }}
        />
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="relative py-12 sm:py-16 lg:py-20 overflow-hidden"
        data-testid="section-about"
      >
        <ParallaxGlow
          color="#00F5D4"
          size={500}
          x="90%"
          y="20%"
          opacity={0.06}
          speed={0.2}
        />
        <ParallaxGlow
          color="#7B61FF"
          size={400}
          x="5%"
          y="80%"
          opacity={0.07}
          speed={0.35}
        />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <FadeInUp>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="h-px w-10"
                style={{ background: "#00F5D4" }}
              />
              <span
                className="text-xs font-semibold tracking-[0.22em] uppercase"
                style={{ color: "#00F5D4" }}
              >
                What We Are
              </span>
            </div>
          </FadeInUp>

          <div className="lg:grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24 mb-12 sm:mb-20">
            <FadeInUp delay={0.1}>
              <h2
                className="font-bold leading-tight tracking-tight mb-6"
                style={{
                  fontSize: "clamp(32px, 4vw, 52px)",
                  letterSpacing: "-0.03em",
                  color: "#E8F0EE",
                }}
                data-testid="text-about-headline"
              >
                Where AI Becomes{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(90deg, #00F5D4, #00D9FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Infrastructure.
                </span>
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <div className="flex flex-col gap-6 pt-2">
                <p
                  className="text-base lg:text-lg leading-relaxed"
                  style={{
                    color: "rgba(232,240,238,0.55)",
                    lineHeight: "1.75",
                  }}
                >
                  Artificial intelligence is moving faster than the systems built
                  to govern and deploy it responsibly. Enterprises want AI in their
                  workflows — but the infrastructure to implement it safely,
                  traceably, and at scale remains fragmented.
                </p>
                <p
                  className="text-base lg:text-lg leading-relaxed font-semibold"
                  style={{
                    color: "#00F5D4",
                    lineHeight: "1.75",
                  }}
                >
                  Arthaura exists to close that gap.
                </p>
                <p
                  className="text-base lg:text-lg leading-relaxed"
                  style={{
                    color: "rgba(232,240,238,0.45)",
                    lineHeight: "1.75",
                  }}
                >
                  We build across the full stack — from enterprise integration and
                  governance layers to AI operating systems and foundational model
                  and hardware research. Every product, every vertical, every
                  research initiative is driven by a single principle:
                </p>
                <p
                  className="text-base lg:text-lg leading-relaxed font-semibold italic"
                  style={{
                    color: "rgba(232,240,238,0.7)",
                    lineHeight: "1.75",
                  }}
                >
                  What does AI require to function reliably in the real world?
                </p>
                <p
                  className="text-base lg:text-lg leading-relaxed"
                  style={{
                    color: "rgba(232,240,238,0.4)",
                    lineHeight: "1.75",
                  }}
                >
                  We are early by intent, deliberate in execution, and building
                  infrastructure designed to endure.
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <a
                    href="/igrix"
                    className="inline-flex items-center gap-2 text-sm font-semibold about-igrix-link"
                    data-testid="link-about-igrix"
                  >
                    View our flagship platform
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </FadeInUp>
          </div>

          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
            data-testid="pillars-grid"
          >
            {pillars.map((pillar, i) => (
              <StaggeredCard key={i} index={i}>
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="relative rounded-xl p-4 sm:p-5 h-full overflow-hidden group cursor-default"
                  style={{
                    background: "rgba(14,19,36,0.6)",
                    border: "1px solid rgba(232,240,238,0.06)",
                    backdropFilter: "blur(12px)",
                  }}
                  data-testid={`pillar-card-${i}`}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${pillar.accent}, transparent)`,
                      opacity: 0.5,
                    }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(ellipse at 50% 0%, ${pillar.accent}08, transparent 70%)`,
                      transition: "opacity 0.4s ease",
                    }}
                  />
                  <div className="relative z-10 flex flex-col h-full">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                      style={{
                        background: `${pillar.accent}12`,
                        border: `1px solid ${pillar.accent}20`,
                      }}
                    >
                      <pillar.icon
                        size={15}
                        style={{ color: pillar.accent }}
                      />
                    </div>
                    <h3
                      className="font-semibold text-sm sm:text-[15px] mb-2"
                      style={{
                        color: "#E8F0EE",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className="text-xs sm:text-[13px] leading-relaxed flex-1"
                      style={{
                        color: "rgba(232,240,238,0.42)",
                        lineHeight: "1.6",
                      }}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              </StaggeredCard>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section
        ref={buildSectionRef}
        id="what-we-build"
        className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
        data-testid="section-what-we-build"
        style={{
          background: "linear-gradient(180deg, #05070D 0%, #0B0F1C 50%, #05070D 100%)",
        }}
      >
        <ParallaxGlow color="#00D9FF" size={500} x="80%" y="20%" opacity={0.04} speed={0.25} />
        <ParallaxGlow color="#7B61FF" size={400} x="10%" y="70%" opacity={0.05} speed={0.3} />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <FadeInUp>
              <div className="flex items-center justify-center gap-3 mb-5">
                <div className="h-px w-8" style={{ background: "#00D9FF" }} />
                <span
                  className="text-xs font-semibold tracking-[0.22em] uppercase"
                  style={{ color: "#00D9FF" }}
                >
                  What We Build
                </span>
                <div className="h-px w-8" style={{ background: "#00D9FF" }} />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <h2
                className="font-bold tracking-tight mb-4"
                style={{
                  fontSize: "clamp(28px, 3.5vw, 44px)",
                  letterSpacing: "-0.03em",
                  color: "#E8F0EE",
                }}
                data-testid="text-build-headline"
              >
                Three Layers.{" "}
                <span
                  style={{
                    background: "linear-gradient(90deg, #00D9FF, #00F5D4)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  One Infrastructure.
                </span>
              </h2>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.15}>
            {(() => {
              const layers = [
                {
                  icon: Building2,
                  layer: "Layer I",
                  title: "Enterprise AI Governance",
                  accent: "#00F5D4",
                  body: "The governance layer above the model — orchestrating workflows, enforcing constraints, and maintaining audit trails across regulated sectors.",
                  status: "Validated in BFSI",
                },
                {
                  icon: Server,
                  layer: "Layer II",
                  title: "IgriX OS",
                  accent: "#00D9FF",
                  body: "Arthaura's AI Operating System. A controlled execution environment integrating orchestration, governance, and deployment infrastructure.",
                  status: "Active development",
                },
                {
                  icon: Microscope,
                  layer: "Layer III",
                  title: "Foundational Research",
                  accent: "#7B61FF",
                  body: "AI model optimisation, performance benchmarking, and hardware-aligned scaling architecture. Three proprietary research directions.",
                  status: "Original. Strategic.",
                },
              ];
              return (
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14 max-w-[1100px] mx-auto">
                  <div
                    className="relative w-full max-w-[480px] mx-auto lg:mx-0 flex-shrink-0"
                    style={{ perspective: "1200px" }}
                    data-testid="layer-stack"
                  >
                    <div className="relative" style={{ height: "320px" }}>
                      {layers.map((layer, i) => {
                        const isActive = activeLayer === i;
                        const baseY = i * 90;
                        const activeY = activeLayer === i
                          ? baseY - 16
                          : i < activeLayer
                            ? baseY - 8
                            : baseY + 8;
                        const scale = isActive ? 1 : 0.94 - (Math.abs(i - activeLayer) * 0.02);
                        const zIndex = isActive ? 30 : 20 - Math.abs(i - activeLayer);
                        return (
                          <motion.div
                            key={i}
                            onClick={() => { setUserClickedLayer(true); setActiveLayer(i); }}
                            animate={{
                              y: activeY,
                              scale,
                              rotateX: isActive ? 0 : 6,
                              opacity: isActive ? 1 : 0.55,
                            }}
                            transition={{
                              duration: 0.5,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="absolute left-0 right-0 cursor-pointer"
                            style={{
                              zIndex,
                              transformOrigin: "center bottom",
                              transformStyle: "preserve-3d",
                            }}
                            data-testid={`build-layer-${i}`}
                          >
                            <div
                              className="relative rounded-xl overflow-hidden px-5 py-4 sm:px-6 sm:py-5"
                              style={{
                                background: isActive
                                  ? `linear-gradient(135deg, rgba(14,19,36,0.95), rgba(11,15,28,0.95))`
                                  : "rgba(14,19,36,0.7)",
                                border: `1px solid ${isActive ? layer.accent + "40" : "rgba(232,240,238,0.06)"}`,
                                boxShadow: isActive
                                  ? `0 8px 32px ${layer.accent}15, 0 0 0 1px ${layer.accent}20`
                                  : "0 4px 16px rgba(0,0,0,0.3)",
                                transition: "border 0.4s ease, box-shadow 0.4s ease, background 0.4s ease",
                              }}
                            >
                              <div
                                className="absolute top-0 left-0 right-0 h-[2px]"
                                style={{
                                  background: `linear-gradient(90deg, transparent, ${layer.accent}, transparent)`,
                                  opacity: isActive ? 0.8 : 0.2,
                                  transition: "opacity 0.4s ease",
                                }}
                              />
                              <div
                                className="absolute inset-0 rounded-xl"
                                style={{
                                  background: `radial-gradient(ellipse at 50% 0%, ${layer.accent}${isActive ? "0C" : "04"}, transparent 70%)`,
                                  transition: "background 0.4s ease",
                                }}
                              />
                              <div className="relative z-10 flex items-center gap-3">
                                <div
                                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                                  style={{
                                    background: `${layer.accent}15`,
                                    border: `1px solid ${layer.accent}30`,
                                  }}
                                >
                                  <layer.icon size={16} style={{ color: layer.accent }} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <span
                                    className="text-[9px] font-bold tracking-[0.2em] uppercase block mb-0.5"
                                    style={{ color: layer.accent, opacity: 0.6 }}
                                    data-testid={`text-layer-label-${i}`}
                                  >
                                    {layer.layer}
                                  </span>
                                  <span
                                    className="text-sm sm:text-[15px] font-semibold block truncate"
                                    style={{ color: isActive ? "#E8F0EE" : "rgba(232,240,238,0.5)" }}
                                    data-testid={`text-layer-title-${i}`}
                                  >
                                    {layer.title}
                                  </span>
                                </div>
                                <span
                                  className="text-[10px] font-semibold flex-shrink-0 hidden sm:block"
                                  style={{ color: layer.accent, opacity: isActive ? 0.8 : 0.4 }}
                                  data-testid={`text-layer-status-${i}`}
                                >
                                  {layer.status}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 w-full lg:w-auto">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeLayer}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{
                              background: `${layers[activeLayer].accent}12`,
                              border: `1px solid ${layers[activeLayer].accent}25`,
                            }}
                          >
                            {(() => {
                              const Icon = layers[activeLayer].icon;
                              return <Icon size={18} style={{ color: layers[activeLayer].accent }} />;
                            })()}
                          </div>
                          <div>
                            <span
                              className="text-[10px] font-bold tracking-[0.25em] uppercase block"
                              style={{ color: layers[activeLayer].accent, opacity: 0.6 }}
                            >
                              {layers[activeLayer].layer}
                            </span>
                            <h3
                              className="font-bold text-lg sm:text-xl tracking-tight"
                              style={{ color: "#E8F0EE", letterSpacing: "-0.02em" }}
                            >
                              {layers[activeLayer].title}
                            </h3>
                          </div>
                        </div>
                        <p
                          className="text-sm sm:text-base leading-relaxed mb-5"
                          style={{ color: "rgba(232,240,238,0.5)", lineHeight: "1.8" }}
                        >
                          {layers[activeLayer].body}
                        </p>
                        <div
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
                          style={{
                            background: `${layers[activeLayer].accent}10`,
                            border: `1px solid ${layers[activeLayer].accent}25`,
                          }}
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: layers[activeLayer].accent }}
                          />
                          <span
                            className="text-xs font-semibold"
                            style={{ color: layers[activeLayer].accent }}
                          >
                            {layers[activeLayer].status}
                          </span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              );
            })()}
          </FadeInUp>
        </div>
      </section>

      {/* RESEARCH */}
      <section
        id="research"
        className="relative py-12 sm:py-16 lg:py-20 overflow-hidden"
        data-testid="section-research"
      >
        <ParallaxGlow color="#9D4EDD" size={600} x="70%" y="30%" opacity={0.06} speed={0.2} />
        <ParallaxGlow color="#00F5D4" size={400} x="15%" y="60%" opacity={0.04} speed={0.35} />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <FadeInUp>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10" style={{ background: "#9D4EDD" }} />
              <span
                className="text-xs font-semibold tracking-[0.22em] uppercase"
                style={{ color: "#9D4EDD" }}
              >
                Research
              </span>
            </div>
          </FadeInUp>

          <div className="lg:grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24">
            <FadeInUp delay={0.1}>
              <h2
                className="font-bold leading-tight tracking-tight mb-6"
                style={{
                  fontSize: "clamp(32px, 4vw, 52px)",
                  letterSpacing: "-0.03em",
                  color: "#E8F0EE",
                }}
                data-testid="text-research-headline"
              >
                The questions{" "}
                <span
                  style={{
                    background: "linear-gradient(90deg, #9D4EDD, #7B61FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  nobody is asking yet.
                </span>
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <div className="flex flex-col gap-6 pt-2">
                <p
                  className="text-base lg:text-lg leading-relaxed"
                  style={{
                    color: "rgba(232,240,238,0.55)",
                    lineHeight: "1.75",
                  }}
                >
                  Arthaura treats AI as a scientific discipline, focused on model
                  optimisation and performance benchmarking to ensure intelligent
                  systems perform and scale reliably.
                </p>
                <p
                  className="text-base lg:text-lg leading-relaxed"
                  style={{
                    color: "rgba(232,240,238,0.45)",
                    lineHeight: "1.75",
                  }}
                >
                  Our three proprietary research directions guide every product
                  we build, spanning from enterprise applications to
                  hardware-level execution.
                </p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section
        id="team"
        className="relative py-14 sm:py-20 lg:py-28 overflow-hidden"
        data-testid="section-team"
        style={{
          background:
            "linear-gradient(180deg, #05070D 0%, #0B0F1C 100%)",
        }}
      >
        <ParallaxGlow
          color="#7B61FF"
          size={600}
          x="50%"
          y="50%"
          opacity={0.05}
          speed={0.25}
        />
        <ParallaxGlow
          color="#00F5D4"
          size={400}
          x="15%"
          y="30%"
          opacity={0.04}
          speed={0.35}
        />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-20">
            <FadeInUp>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div
                  className="h-px w-10"
                  style={{ background: "#7B61FF" }}
                />
                <span
                  className="text-xs font-semibold tracking-[0.22em] uppercase"
                  style={{ color: "#7B61FF" }}
                >
                  Founders
                </span>
                <div
                  className="h-px w-10"
                  style={{ background: "#7B61FF" }}
                />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <h2
                className="font-bold tracking-tight mb-6"
                style={{
                  fontSize: "clamp(32px, 4vw, 52px)",
                  letterSpacing: "-0.03em",
                  color: "#E8F0EE",
                }}
                data-testid="text-team-headline"
              >
                The minds behind
                <br />
                <span
                  style={{
                    background:
                      "linear-gradient(90deg, #7B61FF, #9D4EDD)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Arthaura.
                </span>
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <p
                className="text-base lg:text-lg max-w-xl mx-auto"
                style={{
                  color: "rgba(232,240,238,0.5)",
                  lineHeight: "1.75",
                }}
              >
                Three founders united by a single conviction — that sovereign AI infrastructure
                will define the future of enterprise finance.
              </p>
            </FadeInUp>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-7 max-w-[1000px] mx-auto"
            data-testid="team-grid"
          >
            {founders.map((founder, i) => (
              <StaggeredCard key={i} index={i}>
                <div
                  className="relative group rounded-xl overflow-hidden founder-card"
                  style={{
                    background: "rgba(14,19,36,0.6)",
                    border: "1px solid rgba(232,240,238,0.06)",
                    ["--founder-accent" as string]: founder.accent,
                  }}
                  data-testid={`team-card-${i}`}
                >
                  <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    <img
                      src={founder.photo}
                      alt={founder.name}
                      className="w-full h-full object-cover object-top founder-photo"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `linear-gradient(180deg, transparent 40%, rgba(5,7,13,0.6) 75%, rgba(5,7,13,0.95) 100%)`,
                      }}
                    />
                    <div
                      className="absolute bottom-0 left-0 right-0 h-px"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${founder.accent}40, transparent)`,
                      }}
                    />
                  </div>

                  <div className="p-6 text-center">
                    <h3
                      className="font-bold text-lg mb-1.5 tracking-tight"
                      style={{ color: "#E8F0EE", letterSpacing: "-0.01em" }}
                    >
                      {founder.name}
                    </h3>
                    <p
                      className="text-xs font-semibold tracking-widest uppercase mb-3"
                      style={{ color: founder.accent, opacity: 0.85 }}
                    >
                      {founder.role}
                    </p>
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-md"
                      style={{
                        width: 32,
                        height: 32,
                        color: "rgba(232,240,238,0.4)",
                        border: `1px solid ${founder.accent}30`,
                        background: `${founder.accent}08`,
                      }}
                      data-testid={`team-linkedin-${i}`}
                    >
                      <SiLinkedin size={14} />
                    </a>
                  </div>
                </div>
              </StaggeredCard>
            ))}
          </div>

          <FadeInUp delay={0.3}>
            <div
              className="mt-12 sm:mt-16 rounded-2xl p-6 sm:p-10 lg:p-14 text-center relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(123,97,255,0.08), rgba(157,78,221,0.06))",
                border: "1px solid rgba(123,97,255,0.15)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(123,97,255,0.5), rgba(157,78,221,0.4), transparent)",
                }}
              />
              <h3
                className="font-bold mb-4 tracking-tight"
                style={{
                  fontSize: "clamp(22px, 3vw, 32px)",
                  color: "#E8F0EE",
                  letterSpacing: "-0.02em",
                }}
              >
                Exceptional operators build exceptional infrastructure.
              </h3>
              <p
                className="text-sm lg:text-base max-w-lg mx-auto mb-8"
                style={{
                  color: "rgba(232,240,238,0.5)",
                  lineHeight: "1.7",
                }}
              >
                Arthaura is growing. If you think deeply about systems that
                must not fail, we want to hear from you.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-sm cta-careers"
                data-testid="button-careers"
              >
                Explore Opportunities
                <ArrowRight size={14} />
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="relative pt-14 sm:pt-20 pb-10 sm:pb-12 overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #05070D 0%, #030508 100%)",
        }}
        data-testid="footer"
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(0,245,212,0.15) 30%, rgba(0,217,255,0.12) 70%, transparent 100%)",
          }}
        />

        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: "400px",
            height: "200px",
            background: "radial-gradient(ellipse at center, rgba(0,245,212,0.03) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-16">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <img
                  src={arthauraLogo}
                  alt="Arthaura"
                  className="h-12 sm:h-14 lg:h-16 w-auto object-contain opacity-60"
                  data-testid="img-logo-footer"
                />
              </div>
              <p
                className="text-sm leading-relaxed max-w-xs"
                style={{ color: "rgba(232,240,238,0.3)", lineHeight: "1.7" }}
              >
                AI infrastructure for enterprise finance.
                Auditable. Deterministic. Built for markets that never sleep.
              </p>
              <div className="flex items-center gap-3 mt-1">
                <a
                  href="https://www.linkedin.com/company/arthaura-inc/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md"
                  style={{
                    width: 32,
                    height: 32,
                    color: "rgba(232,240,238,0.4)",
                    border: "1px solid rgba(232,240,238,0.08)",
                    background: "rgba(232,240,238,0.03)",
                  }}
                  data-testid="footer-linkedin-logo"
                >
                  <SiLinkedin size={14} />
                </a>
                <a
                  href="https://www.instagram.com/arthaura_official?igsh=MWk0NXppZGR3dzc5cA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md"
                  style={{
                    width: 32,
                    height: 32,
                    color: "rgba(232,240,238,0.4)",
                    border: "1px solid rgba(232,240,238,0.08)",
                    background: "rgba(232,240,238,0.03)",
                  }}
                  data-testid="footer-instagram-logo"
                >
                  <SiInstagram size={14} />
                </a>
                <a
                  href="https://wa.me/918446401304"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md"
                  style={{
                    width: 32,
                    height: 32,
                    color: "rgba(232,240,238,0.4)",
                    border: "1px solid rgba(232,240,238,0.08)",
                    background: "rgba(232,240,238,0.03)",
                  }}
                  data-testid="footer-whatsapp-logo"
                >
                  <SiWhatsapp size={14} />
                </a>
                <a
                  href="mailto:shelar.aditya@arthaura.com"
                  className="inline-flex items-center justify-center rounded-md"
                  style={{
                    width: 32,
                    height: 32,
                    color: "rgba(232,240,238,0.4)",
                    border: "1px solid rgba(232,240,238,0.08)",
                    background: "rgba(232,240,238,0.03)",
                  }}
                  data-testid="footer-email-logo"
                >
                  <Mail size={14} />
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <span
                className="text-[11px] font-semibold tracking-[0.2em] uppercase"
                style={{ color: "rgba(232,240,238,0.25)" }}
              >
                Navigation
              </span>
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="footer-nav-link text-sm"
                    style={{ color: "rgba(232,240,238,0.4)" }}
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
            style={{
              borderTop: "1px solid rgba(232,240,238,0.04)",
            }}
          >
            <div
              className="text-[11px]"
              style={{ color: "rgba(232,240,238,0.18)" }}
            >
              © 2026 Arthaura Technologies Pvt. Ltd. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <span
                className="text-[11px]"
                style={{ color: "rgba(232,240,238,0.15)" }}
              >
                Privacy Policy
              </span>
              <span
                className="text-[11px]"
                style={{ color: "rgba(232,240,238,0.15)" }}
              >
                Terms of Service
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function GlassCard({
  children,
  accentColor,
  testId,
  variant = "pillar",
}: {
  children: React.ReactNode;
  accentColor: string;
  testId: string;
  variant?: "pillar" | "feature" | "team";
}) {
  const borderRef = useRef<HTMLDivElement>(null);

  const bgStyle =
    variant === "feature"
      ? {
          background: "rgba(14,19,36,0.7)",
          border: "1px solid rgba(0,217,255,0.07)",
          backdropFilter: "blur(12px)",
        }
      : {
          background:
            "linear-gradient(135deg, rgba(14,19,36,0.95), rgba(11,15,28,0.95))",
          border: "1px solid rgba(232,240,238,0.06)",
        };

  const padding =
    variant === "feature" ? "p-7" : variant === "team" ? "p-8" : "p-8";

  return (
    <div
      ref={borderRef}
      className={`relative rounded-xl ${padding} flex flex-col gap-5 h-full hover-elevate glass-card-hover`}
      style={{
        ...bgStyle,
        willChange: "transform",
        ["--card-accent" as string]: accentColor,
      }}
      data-testid={testId}
    >
      {children}
    </div>
  );
}

