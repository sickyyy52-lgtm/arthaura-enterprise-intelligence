import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  Zap,
  Lock,
  BarChart3,
  Server,
  CheckCircle2,
  ArrowRight,
  Network,
  Layers,
  ArrowLeft,
} from "lucide-react";
import { Link } from "wouter";

const TIMING = {
  micro: 0.15,
  standard: 0.3,
  reveal: 0.7,
  revealSlow: 0.8,
  staggerCard: 0.06,
} as const;

const EASE_REVEAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
  { label: "Performance", href: "/#performance" },
  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/#contact" },
];

export default function IgrixPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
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
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-3"
            data-testid="link-logo"
          >
            <div
              className="w-7 h-7 rounded-sm flex items-center justify-center"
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
              className="text-sm font-semibold tracking-tight"
              style={{ color: "#E8F0EE", letterSpacing: "-0.02em" }}
            >
              ARTHAURA
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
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
            <a
              href="/#contact"
              className="nav-cta-button text-sm font-semibold px-5 py-2 rounded-md"
              data-testid="button-nav-contact"
            >
              Get In Touch
            </a>
          </nav>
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
                  Institutional Intelligence Platform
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
              className="mt-16 rounded-2xl p-10 lg:p-14 relative overflow-hidden"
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
                    href="/#contact"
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
                  href="mailto:info@arthaura.com"
                  className="footer-nav-link text-sm"
                  style={{ color: "rgba(232,240,238,0.4)" }}
                  data-testid="footer-contact-info"
                >
                  info@arthaura.com
                </a>
                <a
                  href="mailto:institutions@arthaura.com"
                  className="footer-nav-link text-sm"
                  style={{ color: "rgba(232,240,238,0.4)" }}
                  data-testid="footer-contact-institutions"
                >
                  institutions@arthaura.com
                </a>
                <a
                  href="mailto:careers@arthaura.com"
                  className="footer-nav-link text-sm"
                  style={{ color: "rgba(232,240,238,0.4)" }}
                  data-testid="footer-contact-careers"
                >
                  careers@arthaura.com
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
