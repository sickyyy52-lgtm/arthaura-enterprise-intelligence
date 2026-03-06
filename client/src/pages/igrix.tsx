import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { SiLinkedin, SiWhatsapp, SiInstagram } from "react-icons/si";
import {
  Mail,
  Zap,
  Lock,
  BarChart3,
  Server,
  CheckCircle2,
  ArrowRight,
  Network,
  Layers,
  ArrowLeft,
  Clock,
  Activity,
  Shield,
  Menu,
  X,
} from "lucide-react";
import { Link } from "wouter";
import arthauraLogo from "@assets/Arthaura_F2-removebg-preview_(2)_1772649296027.png";

const TIMING = {
  micro: 0.12,
  standard: 0.3,
  reveal: 0.85,
  revealSlow: 1.0,
  staggerCard: 0.08,
} as const;

const EASE_REVEAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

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

function GlassCard({
  children,
  accentColor,
  testId,
  variant = "feature",
}: {
  children: React.ReactNode;
  accentColor: string;
  testId: string;
  variant?: "feature" | "pillar";
}) {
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

  return (
    <div
      className={`relative rounded-xl p-7 flex flex-col gap-5 h-full hover-elevate glass-card-hover`}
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

const igrixFeatures = [
  {
    icon: BarChart3,
    title: "Live Market Intelligence",
    description:
      "Real-time inference on tick data with deterministic latency bounds across all market conditions.",
  },
  {
    icon: Lock,
    title: "Cryptographic Audit Trails",
    description:
      "Every decision is cryptographically signed, timestamped, and tamper-evident for full regulatory accountability.",
  },
  {
    icon: Network,
    title: "Multi-Market Architecture",
    description:
      "Designed for Indian capital markets and architected for global deployment across diverse regulatory frameworks.",
  },
  {
    icon: Zap,
    title: "Ultra-Low Latency",
    description:
      "2.12ms mean inference latency with deterministic performance guarantees under peak load conditions.",
  },
  {
    icon: Server,
    title: "Sovereign Infrastructure",
    description:
      "Air-gapped deployment options with full data residency controls — your models, your servers, your jurisdiction.",
  },
  {
    icon: Layers,
    title: "Fault-Tolerant Pipelines",
    description:
      "Triple-redundant processing with automatic failover and zero-downtime upgrades across all critical paths.",
  },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "IGRIX", href: "/igrix" },

  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/contact" },
];

const performanceMetrics = [
  { label: "Mean Inference Latency", value: "2.12ms", bar: 95, color: "#00F5D4" },
  { label: "P99 Latency Bound", value: "4.8ms", bar: 88, color: "#00D9FF" },
  { label: "Pipeline Uptime SLA", value: "100%", bar: 100, color: "#00F5D4" },
  { label: "Hash Collision Rate", value: "0.000%", bar: 100, color: "#7B61FF" },
  { label: "Performance vs Baseline", value: "8–20×", bar: 90, color: "#9D4EDD" },
  { label: "Failover Recovery Time", value: "<1ms", bar: 97, color: "#00D9FF" },
];

function MetricBar({ value, color }: { value: number; color: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });
  const reducedMotion = usePrefersReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={{ width: "0%" }}
      animate={inView ? { width: `${value}%` } : { width: "0%" }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { duration: 1.4, delay: inView ? 0.2 : 0, ease: EASE_REVEAL }
      }
      className="h-full rounded-full"
      style={{
        background: `linear-gradient(90deg, ${color}80, ${color})`,
        willChange: "width",
      }}
    />
  );
}

function PerformanceKPI({
  kpi,
  index,
}: {
  kpi: { label: string; desc: string };
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-40px" });
  const reducedMotion = usePrefersReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { duration: TIMING.reveal, delay: inView ? index * 0.08 : 0, ease: EASE_REVEAL }
      }
      className="px-5 py-4 rounded-lg"
      style={{
        background: "rgba(0,245,212,0.05)",
        border: "1px solid rgba(0,245,212,0.1)",
        willChange: "transform, opacity",
      }}
      data-testid={`kpi-${index}`}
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
      <div className="text-xs" style={{ color: "rgba(232,240,238,0.45)" }}>
        {kpi.desc}
      </div>
    </motion.div>
  );
}

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  active,
}: {
  target: string;
  suffix?: string;
  prefix?: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState("0");
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!active) { setDisplay("0"); return; }
    const numTarget = parseFloat(target.replace(/[^0-9.]/g, ""));
    if (isNaN(numTarget)) { setDisplay(target); return; }
    if (reducedMotion) {
      const decimals = target.includes(".") ? target.split(".")[1]?.length || 0 : 0;
      setDisplay(numTarget.toFixed(decimals));
      return;
    }
    const duration = 1800;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = eased * numTarget;
      const decimals = target.includes(".") ? target.split(".")[1]?.length || 0 : 0;
      setDisplay(current.toFixed(decimals));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target, reducedMotion]);

  return (
    <span>
      {prefix}{display}{suffix}
    </span>
  );
}

function PerfStatCell({
  item,
  index,
}: {
  item: { icon: typeof Clock; label: string; value: string; sub: string };
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-40px" });
  const reducedMotion = usePrefersReducedMotion();
  const numMatch = item.value.match(/^(\d+\.?\d*)/);
  const numericPart = numMatch ? numMatch[1] : item.value;
  const suffixPart = numMatch ? item.value.slice(numMatch[1].length) : "";

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { duration: TIMING.reveal, delay: inView ? index * TIMING.staggerCard : 0, ease: EASE_REVEAL }
      }
      className="flex flex-col gap-2 px-6 py-6"
      style={{ background: "rgba(11,15,28,0.92)", willChange: "transform, opacity" }}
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
        <AnimatedCounter target={numericPart} suffix={suffixPart} active={inView} />
      </div>
      <div className="text-xs font-medium" style={{ color: "rgba(232,240,238,0.7)" }}>
        {item.label}
      </div>
      <div className="text-xs" style={{ color: "rgba(232,240,238,0.35)" }}>
        {item.sub}
      </div>
    </motion.div>
  );
}

export default function IgrixPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (window.location.hash) {
      setTimeout(() => {
        const el = document.querySelector(window.location.hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ background: "#05070D", color: "#E8F0EE" }}
    >
      <header
        className={`fixed top-0 left-0 right-0 z-50 nav-header-transition ${scrolled ? "nav-header-scrolled" : "nav-header-top"}`}
        data-testid="nav-header"
      >
        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-8 flex items-center justify-between h-16 sm:h-18 lg:h-20">
          <Link
            href="/"
            className="flex items-center gap-3 flex-shrink-0 relative z-10"
            data-testid="link-logo"
          >
            <img
              src={arthauraLogo}
              alt="Arthaura"
              className="h-10 sm:h-11 lg:h-12 w-auto object-contain"
              style={{ filter: "brightness(1.1)" }}
              data-testid="img-logo-nav"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link-hover text-sm font-medium relative py-1"
                style={{ color: "rgba(232,240,238,0.6)" }}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
                <span
                  className="nav-underline absolute left-0 -bottom-0.5 h-[1.5px] w-0 rounded-full"
                  style={{ background: "#00F5D4" }}
                />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 relative z-10">
            <a
              href="/contact"
              className="nav-cta-button text-sm font-semibold px-5 py-2 rounded-md"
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

      <section
        className="relative pt-32 pb-20 lg:pb-28 overflow-hidden"
        data-testid="section-igrix-hero"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 70% 50% at 50% 30%, rgba(0,217,255,0.04) 0%, transparent 70%),
              radial-gradient(ellipse 50% 40% at 80% 20%, rgba(123,97,255,0.03) 0%, transparent 60%),
              linear-gradient(180deg, #05070D 0%, #0B0F1C 40%, #0E1324 70%, #05070D 100%)
            `,
          }}
        />

        <ParallaxGlow color="#00D9FF" size={700} x="50%" y="30%" opacity={0.05} speed={0.3} />
        <ParallaxGlow color="#7B61FF" size={500} x="85%" y="15%" opacity={0.06} speed={0.4} />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
          <FadeInUp>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm mb-10 footer-nav-link"
              style={{ color: "rgba(232,240,238,0.5)" }}
              data-testid="link-back-home"
            >
              <ArrowLeft size={14} />
              Back to Home
            </Link>
          </FadeInUp>

          <div className="text-center mb-20">
            <FadeInUp>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-px w-10" style={{ background: "#7B61FF" }} />
                <span
                  className="text-xs font-semibold tracking-[0.22em] uppercase"
                  style={{ color: "#7B61FF" }}
                >
                  Flagship Platform
                </span>
                <div className="h-px w-10" style={{ background: "#7B61FF" }} />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <h1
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
                  IGRIX
                </span>
                <br />
                <span style={{ color: "#E8F0EE" }}>
                  Enterprise Intelligence Platform
                </span>
              </h1>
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

          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
            data-testid="igrix-features-grid"
          >
            {igrixFeatures.map((feature, i) => (
              <StaggeredCard key={i} index={i}>
                <GlassCard accentColor="#00F5D4" testId={`igrix-feature-${i}`} variant="feature">
                  <HoverIconWrap>
                    <div
                      className="w-9 h-9 rounded-md flex items-center justify-center"
                      style={{
                        background: "rgba(0,245,212,0.08)",
                        border: "1px solid rgba(0,245,212,0.15)",
                      }}
                    >
                      <feature.icon size={16} style={{ color: "#00F5D4" }} />
                    </div>
                  </HoverIconWrap>
                  <div>
                    <h3 className="font-semibold text-sm mb-2" style={{ color: "#E8F0EE" }}>
                      {feature.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(232,240,238,0.44)", lineHeight: "1.65" }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </GlassCard>
              </StaggeredCard>
            ))}
          </div>

          <FadeInUp delay={0.3}>
            <div
              className="mt-12 sm:mt-16 rounded-2xl p-6 sm:p-10 lg:p-14 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(14,19,36,0.98), rgba(11,15,28,0.98))",
                border: "1px solid rgba(0,245,212,0.1)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(0,245,212,0.4), rgba(0,217,255,0.4), transparent)",
                }}
              />
              <ParallaxGlow color="#00F5D4" size={400} x="80%" y="50%" opacity={0.06} speed={0.15} />

              <div className="lg:grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span
                    className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                    style={{ color: "#00F5D4" }}
                  >
                    Sovereign Deployment
                  </span>
                  <h3
                    className="font-bold mb-4 leading-tight"
                    style={{
                      fontSize: "clamp(24px, 3vw, 36px)",
                      color: "#E8F0EE",
                      letterSpacing: "-0.025em",
                    }}
                  >
                    Your infrastructure.
                    <br />
                    Your jurisdiction.
                  </h3>
                  <p
                    className="text-sm lg:text-base leading-relaxed mb-8"
                    style={{ color: "rgba(232,240,238,0.5)", lineHeight: "1.75" }}
                  >
                    IGRIX supports fully air-gapped, sovereign deployments with zero cloud
                    dependencies. Full data residency controls, on-premises model weights, and
                    cryptographically attested inference chains — designed for institutions that
                    cannot compromise on data sovereignty.
                  </p>
                  <a
                    href="/contact"
                    className="cta-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-sm"
                    data-testid="button-igrix-contact"
                  >
                    Request a Technical Brief
                    <ArrowRight size={14} />
                  </a>
                </div>

                <div className="mt-10 lg:mt-0 grid grid-cols-2 gap-4">
                  {[
                    { label: "Air-Gapped Deployment" },
                    { label: "On-Premises Weights" },
                    { label: "Cryptographic Attestation" },
                    { label: "SEBI Compliant Audit Trail" },
                    { label: "ADGM Framework Ready" },
                    { label: "Zero Cloud Dependency" },
                  ].map((item, i) => (
                    <FadeInUp key={i} delay={0.05 * i} y={12}>
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 size={14} style={{ color: "#00F5D4", flexShrink: 0 }} />
                        <span className="text-sm" style={{ color: "rgba(232,240,238,0.6)" }}>
                          {item.label}
                        </span>
                      </div>
                    </FadeInUp>
                  ))}
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section
        id="performance"
        className="relative py-14 sm:py-20 lg:py-28 overflow-hidden"
        data-testid="section-performance"
      >
        <ParallaxGlow color="#00F5D4" size={500} x="10%" y="30%" opacity={0.06} speed={0.3} />
        <ParallaxGlow color="#9D4EDD" size={400} x="90%" y="70%" opacity={0.07} speed={0.2} />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-12 sm:gap-20 items-start">
            <div>
              <FadeInUp>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-10" style={{ background: "#00F5D4" }} />
                  <span
                    className="text-xs font-semibold tracking-[0.22em] uppercase"
                    style={{ color: "#00F5D4" }}
                  >
                    Performance
                  </span>
                </div>
              </FadeInUp>

              <FadeInUp delay={0.1}>
                <h2
                  className="font-bold tracking-tight mb-6 leading-tight"
                  style={{
                    fontSize: "clamp(32px, 4vw, 52px)",
                    color: "#E8F0EE",
                    letterSpacing: "-0.03em",
                  }}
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
                <p
                  className="text-base lg:text-lg leading-relaxed mb-8"
                  style={{ color: "rgba(232,240,238,0.5)", lineHeight: "1.75" }}
                >
                  Every number shown here is measured in production — not a
                  synthetic benchmark. Arthaura systems are tested under peak
                  order flow conditions representing the
                  highest-volatility sessions of the year.
                </p>
              </FadeInUp>

              <FadeInUp delay={0.3}>
                <div className="flex flex-wrap gap-4 mb-10">
                  {[
                    { label: "8–20×", desc: "Faster than baseline" },
                    { label: "100%", desc: "Uptime SLA" },
                    { label: "0%", desc: "Hash collisions" },
                  ].map((kpi, i) => (
                    <PerformanceKPI key={i} kpi={kpi} index={i} />
                  ))}
                </div>
              </FadeInUp>
            </div>

            <div className="flex flex-col gap-5 mt-10 lg:mt-0" data-testid="performance-metrics">
              {performanceMetrics.map((metric, i) => (
                <StaggeredCard key={i} index={i}>
                  <div
                    className="rounded-xl p-5"
                    style={{
                      background: "rgba(14,19,36,0.8)",
                      border: "1px solid rgba(232,240,238,0.05)",
                    }}
                    data-testid={`metric-${i}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm" style={{ color: "rgba(232,240,238,0.55)" }}>
                        {metric.label}
                      </span>
                      <span
                        className="text-sm font-bold"
                        style={{ color: metric.color, letterSpacing: "-0.01em" }}
                      >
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
                </StaggeredCard>
              ))}
            </div>
          </div>

          <FadeInUp delay={0.2}>
            <div
              className="mt-16 sm:mt-24 rounded-2xl p-6 sm:p-8 lg:p-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden"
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
                <PerfStatCell key={i} item={item} index={i} />
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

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
