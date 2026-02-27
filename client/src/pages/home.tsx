import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Shield,
  Zap,
  Globe,
  Lock,
  BarChart3,
  Server,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Activity,
  Cpu,
  Network,
  FileCheck,
  TrendingUp,
  Clock,
  Layers,
  Hash,
  Inbox,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return scrolled;
}

function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: string; suffix?: string; prefix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const numTarget = parseFloat(target.replace(/[^0-9.]/g, ""));
    if (isNaN(numTarget)) { setDisplay(target); return; }
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numTarget;
      const decimals = target.includes(".") ? (target.split(".")[1]?.length || 0) : 0;
      setDisplay(current.toFixed(decimals));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

function GlowOrb({ color, size, x, y, opacity = 0.15 }: { color: string; size: number; x: string; y: string; opacity?: number }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: color,
        filter: `blur(${size * 0.6}px)`,
        opacity,
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}

export default function Home() {
  const scrolled = useScrolled();
  const [mobileOpen, setMobileOpen] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "IGRIX", href: "#igrix" },
    { label: "Performance", href: "#performance" },
    { label: "Team", href: "#team" },
    { label: "Contact", href: "#contact" },
  ];

  const stats = [
    { icon: Clock, value: "2.12", suffix: "ms", label: "Mean Latency" },
    { icon: TrendingUp, value: "8", suffix: "–20×", label: "Faster Performance" },
    { icon: Activity, value: "100", suffix: "%", label: "Pipeline Uptime" },
    { icon: Hash, value: "0", suffix: "%", label: "Hash Collision Rate" },
  ];

  const pillars = [
    {
      icon: Cpu,
      title: "Original Architecture",
      description: "Built from first principles — not retrofitted from general-purpose models. Every layer of IGRIX is purpose-engineered for capital market dynamics, tick data, and live order flow.",
      accent: "#00F5D4",
    },
    {
      icon: FileCheck,
      title: "Compliance by Design",
      description: "SEBI & ADGM native cryptographic audit trails woven into every inference path. Regulatory compliance is not a layer — it is the foundation.",
      accent: "#7B61FF",
    },
    {
      icon: Shield,
      title: "Resilience Under Pressure",
      description: "Automatic recovery with sub-millisecond failover. Arthaura systems are designed for the conditions where most infrastructure fails — and demonstrates 100% pipeline uptime under live market stress.",
      accent: "#00D9FF",
    },
  ];

  const igrixFeatures = [
    { icon: BarChart3, title: "Live Market Intelligence", description: "Real-time inference on tick data with deterministic latency bounds across all market conditions." },
    { icon: Lock, title: "Cryptographic Audit Trails", description: "Every decision is cryptographically signed, timestamped, and tamper-evident for full regulatory accountability." },
    { icon: Network, title: "Multi-Market Architecture", description: "Designed for Indian capital markets and architected for global deployment across diverse regulatory frameworks." },
    { icon: Zap, title: "Ultra-Low Latency", description: "2.12ms mean inference latency with deterministic performance guarantees under peak load conditions." },
    { icon: Server, title: "Sovereign Infrastructure", description: "Air-gapped deployment options with full data residency controls — your models, your servers, your jurisdiction." },
    { icon: Layers, title: "Fault-Tolerant Pipelines", description: "Triple-redundant processing with automatic failover and zero-downtime upgrades across all critical paths." },
  ];

  const performanceMetrics = [
    { label: "Mean Inference Latency", value: "2.12ms", bar: 95, color: "#00F5D4" },
    { label: "P99 Latency Bound", value: "4.8ms", bar: 88, color: "#00D9FF" },
    { label: "Pipeline Uptime SLA", value: "100%", bar: 100, color: "#00F5D4" },
    { label: "Hash Collision Rate", value: "0.000%", bar: 100, color: "#7B61FF" },
    { label: "Performance vs Baseline", value: "8–20×", bar: 90, color: "#9D4EDD" },
    { label: "Failover Recovery Time", value: "<1ms", bar: 97, color: "#00D9FF" },
  ];

  const teamMembers = [
    {
      name: "Institutional Research Division",
      role: "Core Infrastructure",
      description: "Deep systems engineers and quantitative researchers specializing in fault-tolerant distributed architectures for capital markets.",
      initials: "IRD",
      color: "#00F5D4",
    },
    {
      name: "Compliance Architecture",
      role: "Regulatory Engineering",
      description: "Specialists in SEBI, ADGM, and MAS regulatory frameworks building cryptographic compliance systems from first principles.",
      initials: "CA",
      color: "#7B61FF",
    },
    {
      name: "Intelligence Systems",
      role: "AI & ML Engineering",
      description: "Original architecture team designing inference engines purpose-built for financial market dynamics and live order flow.",
      initials: "IS",
      color: "#00D9FF",
    },
    {
      name: "Reliability Operations",
      role: "SRE & Infrastructure",
      description: "The team responsible for Arthaura's 100% pipeline uptime record — building, testing, and hardening sovereign infrastructure.",
      initials: "RO",
      color: "#9D4EDD",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#05070D", color: "#E8F0EE", fontFamily: "Inter, sans-serif" }}>

      {/* NAV */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(5,7,13,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,245,212,0.08)" : "none",
        }}
        data-testid="nav-header"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="flex items-center gap-3 group" data-testid="link-logo">
            <div
              className="w-8 h-8 rounded-sm flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00F5D4, #00D9FF)" }}
            >
              <span className="text-xs font-black" style={{ color: "#05070D", letterSpacing: "-0.05em" }}>A</span>
            </div>
            <span
              className="text-xl font-bold tracking-tight"
              style={{ color: "#E8F0EE", letterSpacing: "-0.03em" }}
            >
              ARTHAURA
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8" data-testid="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: "rgba(232,240,238,0.6)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#00F5D4")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(232,240,238,0.6)")}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="text-sm font-medium px-5 py-2 rounded-md transition-all duration-200"
              style={{
                color: "#00F5D4",
                border: "1px solid rgba(0,245,212,0.25)",
                background: "rgba(0,245,212,0.04)",
              }}
              onMouseEnter={(e) => { (e.currentTarget.style.background = "rgba(0,245,212,0.1)"); (e.currentTarget.style.borderColor = "rgba(0,245,212,0.4)"); }}
              onMouseLeave={(e) => { (e.currentTarget.style.background = "rgba(0,245,212,0.04)"); (e.currentTarget.style.borderColor = "rgba(0,245,212,0.25)"); }}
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

        {mobileOpen && (
          <div
            className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
            style={{ background: "rgba(5,7,13,0.98)", borderTop: "1px solid rgba(0,245,212,0.08)" }}
          >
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
              href="#contact"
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
        )}
      </header>

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ paddingTop: "80px" }}
        data-testid="section-hero"
      >
        <GlowOrb color="#00F5D4" size={700} x="60%" y="30%" opacity={0.07} />
        <GlowOrb color="#7B61FF" size={500} x="15%" y="60%" opacity={0.08} />
        <GlowOrb color="#00D9FF" size={400} x="80%" y="70%" opacity={0.06} />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,245,212,0.025) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,245,212,0.025) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="max-w-[1280px] mx-auto px-6 lg:px-8 py-24 lg:py-32 relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-10" style={{ background: "#00F5D4" }} />
            <span
              className="text-xs font-semibold tracking-[0.22em] uppercase"
              style={{ color: "#00F5D4" }}
              data-testid="text-hero-eyebrow"
            >
              Foundational AI · Institutional Intelligence
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold leading-[1.05] tracking-tight mb-8 max-w-4xl"
            style={{
              fontSize: "clamp(48px, 7vw, 80px)",
              background: "linear-gradient(135deg, #E8F0EE 0%, #E8F0EE 40%, #00F5D4 70%, #00D9FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.03em",
            }}
            data-testid="text-hero-headline"
          >
            Intelligence built<br />from first principles.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="text-lg lg:text-xl max-w-2xl mb-12 leading-relaxed"
            style={{ color: "rgba(232,240,238,0.55)", lineHeight: "1.7" }}
            data-testid="text-hero-subheading"
          >
            Arthaura builds auditable, fault-tolerant AI infrastructure for financial institutions.
            Sovereign. Deterministic. Designed for the latency demands and regulatory requirements of live capital markets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 mb-20"
          >
            <a
              href="#igrix"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-sm transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #00F5D4, #00D9FF)",
                color: "#05070D",
                boxShadow: "0 0 32px rgba(0,245,212,0.25), 0 0 64px rgba(0,245,212,0.1)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 48px rgba(0,245,212,0.4), 0 0 96px rgba(0,245,212,0.15)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 32px rgba(0,245,212,0.25), 0 0 64px rgba(0,245,212,0.1)")}
              data-testid="button-hero-igrix"
            >
              Explore IGRIX
              <ChevronRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-sm transition-all duration-200"
              style={{
                color: "#E8F0EE",
                border: "1px solid rgba(232,240,238,0.15)",
                background: "rgba(232,240,238,0.04)",
              }}
              onMouseEnter={(e) => { (e.currentTarget.style.background = "rgba(232,240,238,0.08)"); (e.currentTarget.style.borderColor = "rgba(232,240,238,0.25)"); }}
              onMouseLeave={(e) => { (e.currentTarget.style.background = "rgba(232,240,238,0.04)"); (e.currentTarget.style.borderColor = "rgba(232,240,238,0.15)"); }}
              data-testid="button-hero-contact"
            >
              Get In Touch
            </a>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-xl overflow-hidden"
            style={{
              background: "rgba(0,245,212,0.08)",
              border: "1px solid rgba(0,245,212,0.12)",
            }}
            data-testid="stats-bar"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-start gap-1.5 px-6 py-5"
                style={{ background: "rgba(11,15,28,0.9)" }}
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <stat.icon size={16} style={{ color: "#00F5D4", opacity: 0.8 }} />
                <div
                  className="text-2xl lg:text-3xl font-bold tracking-tight"
                  style={{
                    background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    letterSpacing: "-0.02em",
                  }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <span className="text-xs font-medium" style={{ color: "rgba(232,240,238,0.4)" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #05070D)" }}
        />
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-32 lg:py-40 overflow-hidden" data-testid="section-about">
        <GlowOrb color="#00F5D4" size={500} x="90%" y="20%" opacity={0.06} />
        <GlowOrb color="#7B61FF" size={400} x="5%" y="80%" opacity={0.07} />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <FadeInUp>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10" style={{ background: "#00F5D4" }} />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase" style={{ color: "#00F5D4" }}>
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
                    background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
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
                <p className="text-base lg:text-lg leading-relaxed" style={{ color: "rgba(232,240,238,0.55)", lineHeight: "1.75" }}>
                  Arthaura is a foundational AI company. We build the infrastructure layer that financial institutions need to run intelligent systems in production — not in demos.
                </p>
                <p className="text-base lg:text-lg leading-relaxed" style={{ color: "rgba(232,240,238,0.45)", lineHeight: "1.75" }}>
                  Every system we ship operates under live market conditions. Our benchmarks are real. Our latency numbers are production measurements. Our compliance mechanisms are cryptographically verifiable — not assertions.
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <a
                    href="#igrix"
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
                    style={{ color: "#00F5D4" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#00D9FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#00F5D4")}
                    data-testid="link-about-igrix"
                  >
                    View our flagship platform
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </FadeInUp>
          </div>

          <div className="grid md:grid-cols-3 gap-6" data-testid="pillars-grid">
            {pillars.map((pillar, i) => (
              <FadeInUp key={i} delay={0.15 * i}>
                <div
                  className="relative rounded-xl p-8 flex flex-col gap-5 h-full transition-all duration-300 hover-elevate"
                  style={{
                    background: "linear-gradient(135deg, rgba(14,19,36,0.95), rgba(11,15,28,0.95))",
                    border: "1px solid rgba(232,240,238,0.06)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${pillar.accent}20`)}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(232,240,238,0.06)")}
                  data-testid={`pillar-card-${i}`}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-px rounded-t-xl"
                    style={{ background: `linear-gradient(90deg, transparent, ${pillar.accent}40, transparent)` }}
                  />
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${pillar.accent}12`, border: `1px solid ${pillar.accent}20` }}
                  >
                    <pillar.icon size={18} style={{ color: pillar.accent }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-base mb-3" style={{ color: "#E8F0EE", letterSpacing: "-0.01em" }}>
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(232,240,238,0.48)", lineHeight: "1.7" }}>
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* IGRIX */}
      <section id="igrix" className="relative py-32 lg:py-40 overflow-hidden" data-testid="section-igrix"
        style={{ background: "linear-gradient(180deg, #05070D 0%, #0B0F1C 50%, #0E1324 100%)" }}
      >
        <GlowOrb color="#00D9FF" size={700} x="50%" y="40%" opacity={0.05} />
        <GlowOrb color="#7B61FF" size={600} x="90%" y="20%" opacity={0.06} />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(0,217,255,0.03) 0%, transparent 70%)`,
          }}
        />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <FadeInUp>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-px w-10" style={{ background: "#7B61FF" }} />
                <span className="text-xs font-semibold tracking-[0.22em] uppercase" style={{ color: "#7B61FF" }}>
                  Flagship Platform
                </span>
                <div className="h-px w-10" style={{ background: "#7B61FF" }} />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <h2
                className="font-bold tracking-tight mb-6 mx-auto"
                style={{
                  fontSize: "clamp(36px, 5vw, 62px)",
                  letterSpacing: "-0.035em",
                  maxWidth: "800px",
                }}
                data-testid="text-igrix-headline"
              >
                <span
                  style={{
                    background: "linear-gradient(135deg, #E8F0EE 30%, #00D9FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  IGRIX —
                </span>{" "}
                <span style={{ color: "#E8F0EE" }}>Institutional<br />Intelligence Platform</span>
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <p
                className="text-lg max-w-xl mx-auto"
                style={{ color: "rgba(232,240,238,0.5)", lineHeight: "1.7" }}
                data-testid="text-igrix-subheading"
              >
                Built for India's capital markets. Ready for the world.
              </p>
            </FadeInUp>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="igrix-features-grid">
            {igrixFeatures.map((feature, i) => (
              <FadeInUp key={i} delay={0.1 * (i % 3)}>
                <div
                  className="rounded-xl p-7 flex flex-col gap-4 h-full relative transition-all duration-300 hover-elevate"
                  style={{
                    background: "rgba(14,19,36,0.7)",
                    border: "1px solid rgba(0,217,255,0.07)",
                    backdropFilter: "blur(12px)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(0,245,212,0.18)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(0,217,255,0.07)")}
                  data-testid={`igrix-feature-${i}`}
                >
                  <div
                    className="w-9 h-9 rounded-md flex items-center justify-center"
                    style={{ background: "rgba(0,245,212,0.08)", border: "1px solid rgba(0,245,212,0.15)" }}
                  >
                    <feature.icon size={16} style={{ color: "#00F5D4" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-2" style={{ color: "#E8F0EE" }}>{feature.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(232,240,238,0.44)", lineHeight: "1.65" }}>{feature.description}</p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>

          <FadeInUp delay={0.3}>
            <div
              className="mt-16 rounded-2xl p-10 lg:p-14 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(14,19,36,0.98), rgba(11,15,28,0.98))",
                border: "1px solid rgba(0,245,212,0.1)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(0,245,212,0.4), rgba(0,217,255,0.4), transparent)" }}
              />
              <GlowOrb color="#00F5D4" size={400} x="80%" y="50%" opacity={0.06} />

              <div className="lg:grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block" style={{ color: "#00F5D4" }}>
                    Sovereign Deployment
                  </span>
                  <h3
                    className="font-bold mb-4 leading-tight"
                    style={{ fontSize: "clamp(24px, 3vw, 36px)", color: "#E8F0EE", letterSpacing: "-0.025em" }}
                  >
                    Your infrastructure.<br />Your jurisdiction.
                  </h3>
                  <p className="text-sm lg:text-base leading-relaxed mb-8" style={{ color: "rgba(232,240,238,0.5)", lineHeight: "1.75" }}>
                    IGRIX supports fully air-gapped, sovereign deployments with zero cloud dependencies.
                    Full data residency controls, on-premises model weights, and cryptographically attested inference chains — designed for institutions that cannot compromise on data sovereignty.
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-sm"
                    style={{
                      background: "linear-gradient(135deg, #00F5D4, #00D9FF)",
                      color: "#05070D",
                      boxShadow: "0 0 24px rgba(0,245,212,0.2)",
                    }}
                    data-testid="button-igrix-contact"
                  >
                    Request a Technical Brief
                    <ArrowRight size={14} />
                  </a>
                </div>

                <div className="mt-10 lg:mt-0 grid grid-cols-2 gap-4">
                  {[
                    { label: "Air-Gapped Deployment", check: true },
                    { label: "On-Premises Weights", check: true },
                    { label: "Cryptographic Attestation", check: true },
                    { label: "SEBI Compliant Audit Trail", check: true },
                    { label: "ADGM Framework Ready", check: true },
                    { label: "Zero Cloud Dependency", check: true },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <CheckCircle2 size={14} style={{ color: "#00F5D4", flexShrink: 0 }} />
                      <span className="text-sm" style={{ color: "rgba(232,240,238,0.6)" }}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* PERFORMANCE */}
      <section id="performance" className="relative py-32 lg:py-40 overflow-hidden" data-testid="section-performance">
        <GlowOrb color="#00F5D4" size={500} x="10%" y="30%" opacity={0.06} />
        <GlowOrb color="#9D4EDD" size={400} x="90%" y="70%" opacity={0.07} />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <FadeInUp>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-10" style={{ background: "#00F5D4" }} />
                  <span className="text-xs font-semibold tracking-[0.22em] uppercase" style={{ color: "#00F5D4" }}>
                    Performance
                  </span>
                </div>
              </FadeInUp>

              <FadeInUp delay={0.1}>
                <h2
                  className="font-bold tracking-tight mb-6 leading-tight"
                  style={{ fontSize: "clamp(32px, 4vw, 52px)", color: "#E8F0EE", letterSpacing: "-0.03em" }}
                  data-testid="text-performance-headline"
                >
                  Production-grade benchmarks.{" "}
                  <span
                    style={{
                      background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Live market conditions.
                  </span>
                </h2>
              </FadeInUp>

              <FadeInUp delay={0.2}>
                <p className="text-base lg:text-lg leading-relaxed mb-8" style={{ color: "rgba(232,240,238,0.5)", lineHeight: "1.75" }}>
                  Every number shown here is measured in production — not a synthetic benchmark. Arthaura systems are tested under peak order flow conditions representing the highest-volatility sessions of the year.
                </p>
              </FadeInUp>

              <FadeInUp delay={0.3}>
                <div className="flex flex-wrap gap-4 mb-10">
                  {[
                    { label: "8–20×", desc: "Faster than baseline" },
                    { label: "100%", desc: "Uptime SLA" },
                    { label: "0%", desc: "Hash collisions" },
                  ].map((kpi, i) => (
                    <div
                      key={i}
                      className="px-5 py-4 rounded-lg"
                      style={{
                        background: "rgba(0,245,212,0.05)",
                        border: "1px solid rgba(0,245,212,0.1)",
                      }}
                      data-testid={`kpi-${i}`}
                    >
                      <div
                        className="text-2xl font-bold tracking-tight mb-0.5"
                        style={{
                          background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                          letterSpacing: "-0.025em",
                        }}
                      >
                        {kpi.label}
                      </div>
                      <div className="text-xs" style={{ color: "rgba(232,240,238,0.45)" }}>{kpi.desc}</div>
                    </div>
                  ))}
                </div>
              </FadeInUp>
            </div>

            <div className="flex flex-col gap-5" data-testid="performance-metrics">
              {performanceMetrics.map((metric, i) => (
                <FadeInUp key={i} delay={0.08 * i}>
                  <div
                    className="rounded-xl p-5"
                    style={{
                      background: "rgba(14,19,36,0.8)",
                      border: "1px solid rgba(232,240,238,0.05)",
                    }}
                    data-testid={`metric-${i}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm" style={{ color: "rgba(232,240,238,0.55)" }}>{metric.label}</span>
                      <span className="text-sm font-bold" style={{ color: metric.color, letterSpacing: "-0.01em" }}>
                        {metric.value}
                      </span>
                    </div>
                    <div
                      className="h-1 rounded-full overflow-hidden"
                      style={{ background: "rgba(232,240,238,0.06)" }}
                    >
                      <MetricBar value={metric.bar} color={metric.color} />
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>

          <FadeIn delay={0.2}>
            <div
              className="mt-24 rounded-2xl p-8 lg:p-12 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden"
              style={{
                background: "rgba(0,245,212,0.06)",
                border: "1px solid rgba(0,245,212,0.1)",
              }}
              data-testid="performance-stats-grid"
            >
              {[
                { icon: Clock, label: "Mean Latency", value: "2.12ms", sub: "Production measured" },
                { icon: Zap, label: "Performance Gain", value: "8–20×", sub: "vs. baseline models" },
                { icon: Activity, label: "Pipeline Uptime", value: "100%", sub: "Live market verified" },
                { icon: Shield, label: "Collision Rate", value: "0.000%", sub: "Cryptographic integrity" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-2 px-6 py-6"
                  style={{ background: "rgba(11,15,28,0.92)" }}
                >
                  <item.icon size={16} style={{ color: "#00F5D4", opacity: 0.7 }} />
                  <div
                    className="text-xl lg:text-2xl font-bold"
                    style={{
                      background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {item.value}
                  </div>
                  <div className="text-xs font-medium" style={{ color: "rgba(232,240,238,0.7)" }}>{item.label}</div>
                  <div className="text-xs" style={{ color: "rgba(232,240,238,0.35)" }}>{item.sub}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="relative py-32 lg:py-40 overflow-hidden" data-testid="section-team"
        style={{ background: "linear-gradient(180deg, #05070D 0%, #0B0F1C 100%)" }}
      >
        <GlowOrb color="#7B61FF" size={600} x="50%" y="50%" opacity={0.05} />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeInUp>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-px w-10" style={{ background: "#7B61FF" }} />
                <span className="text-xs font-semibold tracking-[0.22em] uppercase" style={{ color: "#7B61FF" }}>
                  The Team
                </span>
                <div className="h-px w-10" style={{ background: "#7B61FF" }} />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <h2
                className="font-bold tracking-tight mb-6"
                style={{ fontSize: "clamp(32px, 4vw, 52px)", letterSpacing: "-0.03em", color: "#E8F0EE" }}
                data-testid="text-team-headline"
              >
                Built by practitioners,<br />
                <span
                  style={{
                    background: "linear-gradient(90deg, #7B61FF, #9D4EDD)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  not theorists.
                </span>
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <p
                className="text-base lg:text-lg max-w-xl mx-auto"
                style={{ color: "rgba(232,240,238,0.5)", lineHeight: "1.75" }}
              >
                Every discipline at Arthaura — from infrastructure engineering to regulatory compliance — is led by specialists with direct experience in financial systems at scale.
              </p>
            </FadeInUp>
          </div>

          <div className="grid md:grid-cols-2 gap-6" data-testid="team-grid">
            {teamMembers.map((member, i) => (
              <FadeInUp key={i} delay={0.1 * (i % 2)}>
                <div
                  className="rounded-xl p-8 flex gap-6 items-start h-full transition-all duration-300 hover-elevate"
                  style={{
                    background: "rgba(14,19,36,0.8)",
                    border: "1px solid rgba(232,240,238,0.05)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${member.color}18`)}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(232,240,238,0.05)")}
                  data-testid={`team-card-${i}`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-bold"
                    style={{
                      background: `${member.color}12`,
                      border: `1px solid ${member.color}22`,
                      color: member.color,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {member.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm mb-0.5" style={{ color: "#E8F0EE" }}>{member.name}</div>
                    <div className="text-xs mb-3 font-medium" style={{ color: member.color, opacity: 0.8 }}>{member.role}</div>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(232,240,238,0.45)", lineHeight: "1.65" }}>{member.description}</p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>

          <FadeInUp delay={0.3}>
            <div
              className="mt-16 rounded-2xl p-10 lg:p-14 text-center relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(123,97,255,0.08), rgba(157,78,221,0.06))",
                border: "1px solid rgba(123,97,255,0.15)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(123,97,255,0.5), rgba(157,78,221,0.4), transparent)" }}
              />
              <h3
                className="font-bold mb-4 tracking-tight"
                style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#E8F0EE", letterSpacing: "-0.02em" }}
              >
                Exceptional operators build exceptional infrastructure.
              </h3>
              <p className="text-sm lg:text-base max-w-lg mx-auto mb-8" style={{ color: "rgba(232,240,238,0.5)", lineHeight: "1.7" }}>
                Arthaura is growing. If you think deeply about systems that must not fail, we want to hear from you.
              </p>
              <a
                href="mailto:careers@arthaura.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-sm"
                style={{
                  background: "linear-gradient(135deg, #7B61FF, #9D4EDD)",
                  color: "#FFFFFF",
                  boxShadow: "0 0 24px rgba(123,97,255,0.2)",
                }}
                data-testid="button-careers"
              >
                Explore Opportunities
                <ArrowRight size={14} />
              </a>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-32 lg:py-40 overflow-hidden" data-testid="section-contact">
        <GlowOrb color="#00F5D4" size={600} x="50%" y="40%" opacity={0.06} />
        <GlowOrb color="#00D9FF" size={400} x="10%" y="70%" opacity={0.05} />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <FadeInUp>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-px w-10" style={{ background: "#00F5D4" }} />
                <span className="text-xs font-semibold tracking-[0.22em] uppercase" style={{ color: "#00F5D4" }}>
                  Contact
                </span>
                <div className="h-px w-10" style={{ background: "#00F5D4" }} />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <h2
                className="font-bold tracking-tight mb-6 leading-tight"
                style={{ fontSize: "clamp(32px, 4.5vw, 56px)", letterSpacing: "-0.03em", color: "#E8F0EE" }}
                data-testid="text-contact-headline"
              >
                Ready to deploy{" "}
                <span
                  style={{
                    background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  sovereign AI?
                </span>
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <p
                className="text-base lg:text-lg mb-12 leading-relaxed"
                style={{ color: "rgba(232,240,238,0.5)", lineHeight: "1.75" }}
              >
                Whether you're evaluating IGRIX for your institution or exploring a bespoke infrastructure deployment, our team responds to qualified institutional inquiries within 24 hours.
              </p>
            </FadeInUp>

            <FadeInUp delay={0.3}>
              <ContactForm />
            </FadeInUp>
          </div>

          <FadeIn delay={0.4}>
            <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8" data-testid="contact-info">
              {[
                { icon: Inbox, label: "General Inquiries", value: "hello@arthaura.com" },
                { icon: Shield, label: "Security & Compliance", value: "security@arthaura.com" },
                { icon: Globe, label: "Institutional Sales", value: "institutions@arthaura.com" },
              ].map((item, i) => (
                <a
                  key={i}
                  href={`mailto:${item.value}`}
                  className="flex flex-col items-center gap-2 group"
                  data-testid={`contact-${i}`}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-1"
                    style={{ background: "rgba(0,245,212,0.07)", border: "1px solid rgba(0,245,212,0.12)" }}
                  >
                    <item.icon size={15} style={{ color: "#00F5D4" }} />
                  </div>
                  <span className="text-xs font-medium" style={{ color: "rgba(232,240,238,0.4)" }}>{item.label}</span>
                  <span
                    className="text-sm font-medium transition-colors duration-200"
                    style={{ color: "rgba(232,240,238,0.65)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#00F5D4")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(232,240,238,0.65)")}
                  >
                    {item.value}
                  </span>
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-12 relative"
        style={{ borderTop: "1px solid rgba(232,240,238,0.06)" }}
        data-testid="footer"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div
              className="w-6 h-6 rounded-sm flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00F5D4, #00D9FF)" }}
            >
              <span className="text-[9px] font-black" style={{ color: "#05070D" }}>A</span>
            </div>
            <span className="text-sm font-semibold" style={{ color: "rgba(232,240,238,0.5)", letterSpacing: "-0.02em" }}>
              ARTHAURA
            </span>
          </div>

          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs transition-colors duration-200"
                style={{ color: "rgba(232,240,238,0.35)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(232,240,238,0.65)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(232,240,238,0.35)")}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="text-xs" style={{ color: "rgba(232,240,238,0.25)" }}>
            © 2026 Arthaura. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function MetricBar({ value, color }: { value: number; color: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ width: "0%" }}
      animate={inView ? { width: `${value}%` } : {}}
      transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="h-full rounded-full"
      style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
    />
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", org: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl p-12 text-center"
        style={{
          background: "rgba(0,245,212,0.04)",
          border: "1px solid rgba(0,245,212,0.15)",
        }}
        data-testid="contact-success"
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ background: "rgba(0,245,212,0.1)", border: "1px solid rgba(0,245,212,0.2)" }}
        >
          <CheckCircle2 size={24} style={{ color: "#00F5D4" }} />
        </div>
        <h3 className="font-bold text-xl mb-3" style={{ color: "#E8F0EE" }}>Message received.</h3>
        <p className="text-sm" style={{ color: "rgba(232,240,238,0.5)" }}>
          Our institutional team will respond within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl p-8 lg:p-10 flex flex-col gap-4 text-left"
      style={{
        background: "rgba(14,19,36,0.9)",
        border: "1px solid rgba(232,240,238,0.06)",
      }}
      data-testid="contact-form"
    >
      <div className="grid md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium" style={{ color: "rgba(232,240,238,0.5)" }}>Full Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            placeholder="Jane Smith"
            className="rounded-md px-4 py-3 text-sm outline-none transition-all duration-200"
            style={{
              background: "rgba(232,240,238,0.04)",
              border: "1px solid rgba(232,240,238,0.1)",
              color: "#E8F0EE",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,245,212,0.35)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(232,240,238,0.1)")}
            data-testid="input-name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium" style={{ color: "rgba(232,240,238,0.5)" }}>Organisation</label>
          <input
            type="text"
            value={form.org}
            onChange={(e) => setForm({ ...form, org: e.target.value })}
            required
            placeholder="Your Institution"
            className="rounded-md px-4 py-3 text-sm outline-none transition-all duration-200"
            style={{
              background: "rgba(232,240,238,0.04)",
              border: "1px solid rgba(232,240,238,0.1)",
              color: "#E8F0EE",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,245,212,0.35)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(232,240,238,0.1)")}
            data-testid="input-org"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium" style={{ color: "rgba(232,240,238,0.5)" }}>Institutional Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          placeholder="jane@institution.com"
          className="rounded-md px-4 py-3 text-sm outline-none transition-all duration-200"
          style={{
            background: "rgba(232,240,238,0.04)",
            border: "1px solid rgba(232,240,238,0.1)",
            color: "#E8F0EE",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,245,212,0.35)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(232,240,238,0.1)")}
          data-testid="input-email"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium" style={{ color: "rgba(232,240,238,0.5)" }}>Message</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
          placeholder="Describe your infrastructure requirements or inquiry..."
          rows={4}
          className="rounded-md px-4 py-3 text-sm outline-none transition-all duration-200 resize-none"
          style={{
            background: "rgba(232,240,238,0.04)",
            border: "1px solid rgba(232,240,238,0.1)",
            color: "#E8F0EE",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,245,212,0.35)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(232,240,238,0.1)")}
          data-testid="input-message"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-2 flex items-center justify-center gap-2 py-3.5 rounded-md font-semibold text-sm transition-all duration-200"
        style={{
          background: loading ? "rgba(0,245,212,0.5)" : "linear-gradient(135deg, #00F5D4, #00D9FF)",
          color: "#05070D",
          boxShadow: loading ? "none" : "0 0 24px rgba(0,245,212,0.2)",
          cursor: loading ? "not-allowed" : "pointer",
        }}
        data-testid="button-contact-submit"
      >
        {loading ? (
          <>
            <div
              className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin"
              style={{ borderColor: "rgba(5,7,13,0.3)", borderTopColor: "transparent" }}
            />
            Sending...
          </>
        ) : (
          <>
            Send Inquiry
            <ArrowRight size={14} />
          </>
        )}
      </button>
    </form>
  );
}
