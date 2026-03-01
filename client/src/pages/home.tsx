import { useEffect, useRef, useState, useMemo } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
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
} from "lucide-react";
import { SiLinkedin, SiWhatsapp } from "react-icons/si";
import adityaPhoto from "@assets/Aditya_Shelar_1772347995183.jpeg";
import vimarshPhoto from "@assets/Vimarsh_Mane_1772347995180.jpeg";
import sujalPhoto from "@assets/Sujal_Kapale_1772347995182.jpeg";

const TIMING = {
  micro: 0.15,
  standard: 0.3,
  reveal: 0.7,
  revealSlow: 0.8,
  staggerCard: 0.06,
} as const;

const EASE_REVEAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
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
  y = 20,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-60px" });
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
  const inView = useInView(ref, { once: false, margin: "-40px" });
  const [hasRevealed, setHasRevealed] = useState(false);

  useEffect(() => {
    if (inView && !hasRevealed) setHasRevealed(true);
  }, [inView, hasRevealed]);

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : {
              duration: TIMING.reveal,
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
      whileHover={{ scale: 1.08 }}
      transition={{ duration: TIMING.micro, ease: "easeOut" }}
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
  const heroRef = useRef(null);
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
        icon: Cpu,
        title: "Original Architecture",
        description:
          "Built from first principles — not retrofitted from general-purpose models. Every layer of IGRIX is purpose-engineered for capital market dynamics, tick data, and live order flow.",
        accent: "#00F5D4",
      },
      {
        icon: FileCheck,
        title: "Compliance by Design",
        description:
          "SEBI & ADGM native cryptographic audit trails woven into every inference path. Regulatory compliance is not a layer — it is the foundation.",
        accent: "#7B61FF",
      },
      {
        icon: Shield,
        title: "Resilience Under Pressure",
        description:
          "Automatic recovery with sub-millisecond failover. Arthaura systems are designed for the conditions where most infrastructure fails — and demonstrates 100% pipeline uptime under live market stress.",
        accent: "#00D9FF",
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
      },
      {
        name: "Vimarsh Mane",
        role: "Co-Founder",
        photo: vimarshPhoto,
        accent: "#7B61FF",
      },
      {
        name: "Sujal Kapale",
        role: "Co-Founder",
        photo: sujalPhoto,
        accent: "#00D9FF",
      },
    ],
    []
  );

  const heroDelays = reducedMotion
    ? { eyebrow: 0, h1: 0, sub: 0, ctas: 0 }
    : { eyebrow: 0.15, h1: 0.35, sub: 0.55, ctas: 0.75 };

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
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
          <a
            href="#"
            className="flex items-center gap-3 group"
            data-testid="link-logo"
          >
            <div
              className="w-8 h-8 rounded-sm flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #00F5D4, #00D9FF)",
              }}
            >
              <span
                className="text-xs font-black"
                style={{ color: "#05070D", letterSpacing: "-0.05em" }}
              >
                A
              </span>
            </div>
            <span
              className="text-xl font-bold tracking-tight"
              style={{ color: "#E8F0EE", letterSpacing: "-0.03em" }}
            >
              ARTHAURA
            </span>
          </a>

          <nav
            className="hidden md:flex items-center gap-8"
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

          <div className="hidden md:flex items-center gap-3">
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
              className="flex items-center justify-center gap-3 mb-10"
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
                Foundational AI · Institutional Intelligence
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
              className="text-lg lg:text-xl mx-auto mb-14 leading-relaxed"
              style={{
                color: "rgba(232,240,238,0.55)",
                lineHeight: "1.75",
                maxWidth: "720px",
              }}
              data-testid="text-hero-subheading"
            >
              Arthaura is a foundational AI company. We don't wrap existing models
              or adopt off-the-shelf frameworks. We research, architect, and build
              original intelligence infrastructure — and then we deploy it in
              products that work in the real world.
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
                href="/igrix"
                className="hero-cta-primary inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-sm"
                data-testid="button-hero-igrix"
              >
                Explore Arthaura
                <ChevronRight size={16} />
              </a>
              <a
                href="/contact"
                className="hero-cta-ghost inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-sm"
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
        className="relative py-20 lg:py-28 overflow-hidden"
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

          <div className="lg:grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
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
                We don't promise performance.{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(90deg, #00F5D4, #00D9FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  We demonstrate it.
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
                  Arthaura is a foundational AI company. We build the
                  infrastructure layer that financial institutions need to
                  run intelligent systems in production — not in demos.
                </p>
                <p
                  className="text-base lg:text-lg leading-relaxed"
                  style={{
                    color: "rgba(232,240,238,0.45)",
                    lineHeight: "1.75",
                  }}
                >
                  Every system we ship operates under live market conditions.
                  Our benchmarks are real. Our latency numbers are production
                  measurements. Our compliance mechanisms are
                  cryptographically verifiable — not assertions.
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
            className="grid md:grid-cols-3 gap-6"
            data-testid="pillars-grid"
          >
            {pillars.map((pillar, i) => (
              <StaggeredCard key={i} index={i}>
                <GlassCard
                  accentColor={pillar.accent}
                  testId={`pillar-card-${i}`}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-px rounded-t-xl"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${pillar.accent}40, transparent)`,
                    }}
                  />
                  <HoverIconWrap accentColor={pillar.accent}>
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: `${pillar.accent}12`,
                        border: `1px solid ${pillar.accent}20`,
                      }}
                    >
                      <pillar.icon
                        size={18}
                        style={{ color: pillar.accent }}
                      />
                    </div>
                  </HoverIconWrap>
                  <div>
                    <h3
                      className="font-semibold text-base mb-3"
                      style={{
                        color: "#E8F0EE",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{
                        color: "rgba(232,240,238,0.48)",
                        lineHeight: "1.7",
                      }}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </GlassCard>
              </StaggeredCard>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section
        id="team"
        className="relative py-20 lg:py-28 overflow-hidden"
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
          <div className="text-center mb-20">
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
                will define the future of institutional finance.
              </p>
            </FadeInUp>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-[1000px] mx-auto"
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
                      className="text-xs font-semibold tracking-widest uppercase"
                      style={{ color: founder.accent, opacity: 0.85 }}
                    >
                      {founder.role}
                    </p>
                  </div>
                </div>
              </StaggeredCard>
            ))}
          </div>

          <FadeInUp delay={0.3}>
            <div
              className="mt-16 rounded-2xl p-10 lg:p-14 text-center relative overflow-hidden"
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
        className="relative pt-20 pb-12 overflow-hidden"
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-16">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3 relative">
                <div
                  className="absolute -left-3 -top-3 w-16 h-16 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle, rgba(0,245,212,0.06) 0%, transparent 70%)",
                  }}
                />
                <div
                  className="w-7 h-7 rounded-sm flex items-center justify-center relative"
                  style={{
                    background: "linear-gradient(135deg, #00F5D4, #00D9FF)",
                  }}
                >
                  <span
                    className="text-[10px] font-black"
                    style={{ color: "#05070D" }}
                  >
                    A
                  </span>
                </div>
                <span
                  className="text-sm font-semibold tracking-wide"
                  style={{ color: "rgba(232,240,238,0.6)" }}
                >
                  ARTHAURA
                </span>
              </div>
              <p
                className="text-sm leading-relaxed max-w-xs"
                style={{ color: "rgba(232,240,238,0.3)", lineHeight: "1.7" }}
              >
                Sovereign AI infrastructure for institutional finance.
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

            <div className="flex flex-col gap-5">
              <span
                className="text-[11px] font-semibold tracking-[0.2em] uppercase"
                style={{ color: "rgba(232,240,238,0.25)" }}
              >
                Contact
              </span>
              <div className="flex flex-col gap-3">
                <a
                  href="mailto:shelar.aditya@arthaura.com"
                  className="footer-nav-link text-sm"
                  style={{ color: "rgba(232,240,238,0.4)" }}
                  data-testid="footer-contact-email"
                >
                  shelar.aditya@arthaura.com
                </a>
                <a
                  href="tel:+918446401304"
                  className="footer-nav-link text-sm"
                  style={{ color: "rgba(232,240,238,0.4)" }}
                  data-testid="footer-contact-phone"
                >
                  +91 8446401304
                </a>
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

