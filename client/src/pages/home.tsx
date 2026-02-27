import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Shield,
  Zap,
  Globe,
  Lock,
  BarChart3,
  Server,
  CheckCircle2,
  ArrowRight,
  Activity,
  Cpu,
  Network,
  FileCheck,
  TrendingUp,
  Clock,
  Layers,
  Hash,
  Menu,
  X,
  Brain,
  Eye,
  Database,
  Settings,
  LineChart,
  Building2,
  Landmark,
  HeartPulse,
  Factory,
  Leaf,
  Truck,
  GraduationCap,
  Users,
} from "lucide-react";
import heroImage from "@assets/IgriX_1772214503647.png";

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

function StatCard({ value, label, icon: Icon, color = "#00F5D4" }: { value: string; label: string; icon: any; color?: string }) {
  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-3 flex-1 min-w-0"
      style={{
        background: "rgba(14,19,36,0.8)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <Icon size={16} style={{ color, opacity: 0.8 }} />
      <div
        className="text-2xl font-bold tracking-tight"
        style={{ color, letterSpacing: "-0.02em" }}
      >
        {value}
      </div>
      <span className="text-xs" style={{ color: "rgba(232,240,238,0.45)" }}>
        {label}
      </span>
    </div>
  );
}

function MetricBar({ value, label, metric, color = "#00F5D4" }: { value: number; label: string; metric: string; color?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="flex-1 min-w-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs" style={{ color: "rgba(232,240,238,0.5)" }}>{label}</span>
        <span className="text-xs font-semibold" style={{ color }}>{metric}</span>
      </div>
      <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
        <motion.div
          initial={{ width: "0%" }}
          animate={inView ? { width: `${value}%` } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}60, ${color})` }}
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, color = "#00F5D4" }: { icon: any; title: string; description: string; color?: string }) {
  return (
    <div
      className="rounded-xl p-6 flex flex-col gap-4 h-full transition-all duration-300"
      style={{
        background: "rgba(14,19,36,0.7)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${color}25`)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)")}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center"
        style={{ background: `${color}10`, border: `1px solid ${color}18` }}
      >
        <Icon size={16} style={{ color }} />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2" style={{ color: "#E8F0EE" }}>{title}</h4>
        <p className="text-xs leading-relaxed" style={{ color: "rgba(232,240,238,0.42)", lineHeight: "1.65" }}>{description}</p>
      </div>
    </div>
  );
}

function IndustryCard({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <div
      className="rounded-xl p-5 flex items-start gap-4 transition-all duration-300"
      style={{
        background: "rgba(14,19,36,0.6)",
        border: "1px solid rgba(255,255,255,0.05)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(0,245,212,0.15)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)")}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{ background: "rgba(0,245,212,0.08)" }}
      >
        <Icon size={14} style={{ color: "#00F5D4" }} />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-1" style={{ color: "#E8F0EE" }}>{title}</h4>
        <p className="text-xs leading-relaxed" style={{ color: "rgba(232,240,238,0.4)", lineHeight: "1.6" }}>{description}</p>
      </div>
    </div>
  );
}

function BigStat({ value, label, sub, color = "#00F5D4" }: { value: string; label: string; sub: string; color?: string }) {
  return (
    <div className="flex-1 text-center px-4 py-6">
      <div
        className="text-3xl lg:text-4xl font-bold tracking-tight mb-2"
        style={{
          background: `linear-gradient(135deg, ${color}, #00D9FF)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          letterSpacing: "-0.03em",
        }}
      >
        {value}
      </div>
      <div className="text-sm font-medium mb-1" style={{ color: "#E8F0EE" }}>{label}</div>
      <div className="text-xs" style={{ color: "rgba(232,240,238,0.38)" }}>{sub}</div>
    </div>
  );
}

export default function Home() {
  const scrolled = useScrolled();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "IGRIX", href: "#igrix" },
    { label: "Performance", href: "#performance" },
    { label: "Industries", href: "#industries" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#05070D", color: "#E8F0EE", fontFamily: "Inter, sans-serif" }}>

      {/* ===== NAV ===== */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(5,7,13,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,245,212,0.06)" : "1px solid transparent",
        }}
        data-testid="nav-header"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-[72px]">
          <a href="#" className="flex items-center gap-2.5" data-testid="link-logo">
            <div
              className="w-7 h-7 rounded flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00F5D4, #00D9FF)" }}
            >
              <span className="text-[10px] font-black" style={{ color: "#05070D" }}>A</span>
            </div>
            <span className="text-lg font-bold tracking-tight" style={{ letterSpacing: "-0.03em" }}>
              <span style={{ color: "#E8F0EE" }}>Igri</span>
              <span style={{ color: "#00F5D4" }}>X</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7" data-testid="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[13px] font-medium transition-colors duration-200"
                style={{ color: "rgba(232,240,238,0.55)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#00F5D4")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(232,240,238,0.55)")}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="text-[13px] font-semibold px-5 py-2 rounded-md transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #00F5D4, #00D9FF)",
                color: "#05070D",
              }}
              data-testid="button-nav-cta"
            >
              Get Started
            </a>
          </div>

          <button
            className="md:hidden p-2"
            style={{ color: "#E8F0EE" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4" style={{ background: "rgba(5,7,13,0.98)" }}>
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm py-2" style={{ color: "rgba(232,240,238,0.7)" }} onClick={() => setMobileOpen(false)} data-testid={`link-mobile-${link.label.toLowerCase()}`}>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ===== HERO ===== */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden" data-testid="section-hero">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 20%, rgba(0,217,255,0.06) 0%, transparent 60%)" }}
        />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1
              className="font-bold tracking-tight mb-4"
              style={{ fontSize: "clamp(52px, 8vw, 96px)", letterSpacing: "-0.04em", lineHeight: 1 }}
              data-testid="text-hero-title"
            >
              <span style={{ color: "#E8F0EE" }}>Igri</span>
              <span
                style={{
                  background: "linear-gradient(135deg, #00F5D4, #00D9FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                X
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-base lg:text-lg mb-10"
            style={{ color: "rgba(232,240,238,0.5)" }}
            data-testid="text-hero-sub"
          >
            High Performance Strategic AI
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-3xl mx-auto rounded-2xl overflow-hidden"
          >
            <div
              className="absolute -inset-1 rounded-2xl pointer-events-none"
              style={{
                background: "linear-gradient(135deg, rgba(0,245,212,0.15), rgba(123,97,255,0.12), rgba(0,217,255,0.1))",
                filter: "blur(24px)",
              }}
            />
            <img
              src={heroImage}
              alt="IgriX Platform"
              className="relative w-full rounded-2xl"
              style={{ border: "1px solid rgba(0,245,212,0.12)" }}
              data-testid="img-hero"
            />
          </motion.div>
        </div>
      </section>

      {/* ===== SECTION 1: Intelligence Redefined ===== */}
      <section id="about" className="relative py-24 lg:py-32 overflow-hidden" data-testid="section-intelligence">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(0,245,212,0.04) 0%, transparent 50%)" }} />
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

          <div className="lg:grid lg:grid-cols-2 gap-16 items-start mb-12">
            <FadeInUp>
              <div className="mb-8 lg:mb-0">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px w-8" style={{ background: "#00F5D4" }} />
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase" style={{ color: "rgba(232,240,238,0.4)" }}>Core Technology</span>
                </div>
                <h2 className="font-bold leading-tight mb-5" style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.035em" }} data-testid="text-intel-headline">
                  <span style={{ color: "#E8F0EE" }}>Intelligence</span><br />
                  <span style={{
                    background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>Redefined</span>
                </h2>
                <p className="text-sm lg:text-base leading-relaxed" style={{ color: "rgba(232,240,238,0.45)", lineHeight: "1.7", maxWidth: "460px" }}>
                  Foundational AI infrastructure built from first principles for live capital markets. Original architecture — not retrofitted from general-purpose models. Every layer is purpose-engineered for institutional-grade performance.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <div className="grid grid-cols-3 gap-3">
                <StatCard value="2.12ms" label="Mean Inference Latency" icon={Clock} color="#00F5D4" />
                <StatCard value="100%" label="Pipeline Uptime" icon={Activity} color="#00D9FF" />
                <StatCard value="0%" label="Hash Collision Rate" icon={Hash} color="#7B61FF" />
              </div>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.2}>
            <div className="grid md:grid-cols-3 gap-3">
              <FeatureCard
                icon={Cpu}
                title="Original Architecture"
                description="Built from scratch for financial market dynamics, tick data, and live order flow — no general-purpose model wrappers."
                color="#00F5D4"
              />
              <FeatureCard
                icon={Lock}
                title="Cryptographic Audit"
                description="SEBI & ADGM native cryptographic audit trails woven into every inference path for verifiable compliance."
                color="#7B61FF"
              />
              <FeatureCard
                icon={Shield}
                title="Fault-Tolerant Design"
                description="Sub-millisecond failover with automatic recovery. Designed for conditions where most infrastructure fails."
                color="#00D9FF"
              />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== SECTION 2: Precision at Scale ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "linear-gradient(180deg, #05070D 0%, #0B0F1C 100%)" }} data-testid="section-precision">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 80% 40%, rgba(123,97,255,0.04) 0%, transparent 50%)" }} />
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

          <div className="lg:grid lg:grid-cols-2 gap-16 items-start mb-12">
            <FadeInUp>
              <div className="mb-8 lg:mb-0">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px w-8" style={{ background: "#7B61FF" }} />
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase" style={{ color: "rgba(232,240,238,0.4)" }}>Performance</span>
                </div>
                <h2 className="font-bold leading-tight mb-5" style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.035em" }} data-testid="text-precision-headline">
                  <span style={{ color: "#E8F0EE" }}>Precision</span><br />
                  <span style={{
                    background: "linear-gradient(90deg, #7B61FF, #9D4EDD)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>at Scale</span>
                </h2>
                <p className="text-sm lg:text-base leading-relaxed" style={{ color: "rgba(232,240,238,0.45)", lineHeight: "1.7", maxWidth: "460px" }}>
                  Every benchmark shown is measured in production — not synthetic. Tested under peak order flow conditions representing the highest-volatility sessions of the year.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <div className="grid grid-cols-3 gap-3">
                <StatCard value="8–20×" label="Faster Than Baseline" icon={Zap} color="#7B61FF" />
                <StatCard value="<1ms" label="Failover Recovery" icon={TrendingUp} color="#9D4EDD" />
                <StatCard value="99.99%" label="Accuracy Rate" icon={CheckCircle2} color="#00F5D4" />
              </div>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.2}>
            <div
              className="rounded-xl p-6 grid grid-cols-2 lg:grid-cols-4 gap-6"
              style={{
                background: "rgba(14,19,36,0.6)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              data-testid="metric-bars"
            >
              <MetricBar value={95} label="Inference Latency" metric="2.12ms" color="#00F5D4" />
              <MetricBar value={88} label="P99 Bound" metric="4.8ms" color="#00D9FF" />
              <MetricBar value={100} label="Uptime SLA" metric="100%" color="#7B61FF" />
              <MetricBar value={97} label="Failover Time" metric="<1ms" color="#9D4EDD" />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== SECTION 3: Built for Reliability ===== */}
      <section id="igrix" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "#0B0F1C" }} data-testid="section-reliability">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 80%, rgba(0,245,212,0.04) 0%, transparent 50%)" }} />
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

          <div className="lg:grid lg:grid-cols-2 gap-16 items-start mb-14">
            <FadeInUp>
              <div className="mb-8 lg:mb-0">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px w-8" style={{ background: "#00F5D4" }} />
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase" style={{ color: "rgba(232,240,238,0.4)" }}>Reliability</span>
                </div>
                <h2 className="font-bold leading-tight mb-5" style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.035em" }} data-testid="text-reliability-headline">
                  <span style={{ color: "#E8F0EE" }}>Built for</span><br />
                  <span style={{
                    background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>Reliability</span>
                </h2>
                <p className="text-sm lg:text-base leading-relaxed" style={{ color: "rgba(232,240,238,0.45)", lineHeight: "1.7", maxWidth: "460px" }}>
                  Sovereign, air-gapped deployment options with full data residency controls. Your models, your servers, your jurisdiction. Designed for institutions that cannot compromise.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <div className="grid grid-cols-3 gap-3">
                <StatCard value="100%" label="Pipeline Uptime" icon={Server} color="#00F5D4" />
                <StatCard value="Zero" label="Cloud Dependencies" icon={Globe} color="#00D9FF" />
                <StatCard value="Triple" label="Redundancy Level" icon={Layers} color="#7B61FF" />
              </div>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.1}>
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-6" style={{ background: "rgba(0,245,212,0.4)" }} />
                <span className="text-xs font-semibold" style={{ color: "rgba(232,240,238,0.55)" }}>Testing Environments</span>
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <div className="grid md:grid-cols-3 gap-3">
              <FeatureCard
                icon={Activity}
                title="Live Market Stress Tests"
                description="Continuously validated under live peak-volatility conditions simulating worst-case market scenarios."
                color="#00F5D4"
              />
              <FeatureCard
                icon={Network}
                title="Multi-Region Failover"
                description="Instant switchover between primary and secondary nodes with zero data loss guarantees across regions."
                color="#00D9FF"
              />
              <FeatureCard
                icon={FileCheck}
                title="Compliance Validation"
                description="Automated regulatory compliance tests running against SEBI, ADGM and MAS frameworks continuously."
                color="#7B61FF"
              />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== SECTION 4: Universal Understanding ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "linear-gradient(180deg, #0B0F1C 0%, #0E1324 100%)" }} data-testid="section-universal">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 30% 40%, rgba(123,97,255,0.04) 0%, transparent 50%)" }} />
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <FadeInUp>
              <h2 className="font-bold leading-tight mb-5" style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.035em" }} data-testid="text-universal-headline">
                <span style={{ color: "#E8F0EE" }}>Universal</span><br />
                <span style={{
                  background: "linear-gradient(90deg, #7B61FF, #9D4EDD)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>Understanding</span>
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <p className="text-sm lg:text-base leading-relaxed" style={{ color: "rgba(232,240,238,0.45)", lineHeight: "1.7" }}>
                IGRIX processes structured and unstructured data across multiple modalities — from tick-level market data to regulatory filings, earnings calls, and geopolitical signals — with a unified inference architecture.
              </p>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.1}>
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-6" style={{ background: "rgba(123,97,255,0.5)" }} />
                <span className="text-xs font-semibold" style={{ color: "rgba(232,240,238,0.55)" }}>Cross-Modal Intelligence</span>
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.15}>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
              <FeatureCard icon={BarChart3} title="Market Data Streams" description="Real-time processing of tick data, order flow, and price action across multiple exchanges." color="#00F5D4" />
              <FeatureCard icon={FileCheck} title="Regulatory Filings" description="Automated extraction and analysis of SEBI filings, annual reports, and compliance documents." color="#7B61FF" />
              <FeatureCard icon={Brain} title="Sentiment Analysis" description="NLP-powered analysis of earnings calls, news feeds, and market commentary in real-time." color="#00D9FF" />
              <FeatureCard icon={Eye} title="Pattern Recognition" description="Deep learning models identifying cross-asset correlations and anomalous market patterns." color="#9D4EDD" />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== SECTION 5: Transforming Industries ===== */}
      <section id="industries" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "#0E1324" }} data-testid="section-industries">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 70% 60%, rgba(0,245,212,0.04) 0%, transparent 50%)" }} />
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <FadeInUp>
              <h2 className="font-bold leading-tight mb-5" style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.035em" }} data-testid="text-industries-headline">
                <span style={{ color: "#E8F0EE" }}>Transforming</span><br />
                <span style={{
                  background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>Industries</span>
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <p className="text-sm lg:text-base leading-relaxed" style={{ color: "rgba(232,240,238,0.45)", lineHeight: "1.7" }}>
                While purpose-built for capital markets, IGRIX's architecture extends to any domain requiring deterministic, auditable, low-latency AI inference.
              </p>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.15}>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3" data-testid="industry-grid">
              <IndustryCard icon={LineChart} title="Capital Markets" description="Real-time trade surveillance, risk assessment, and market intelligence for exchanges and broker-dealers." />
              <IndustryCard icon={Landmark} title="Banking & Finance" description="Fraud detection, credit risk modeling, and regulatory reporting with cryptographic audit trails." />
              <IndustryCard icon={Building2} title="Asset Management" description="Portfolio optimization, factor analysis, and alternative data integration at institutional scale." />
              <IndustryCard icon={HeartPulse} title="Healthcare" description="Medical data processing with sovereign deployment and full patient data residency compliance." />
              <IndustryCard icon={Factory} title="Manufacturing" description="Predictive maintenance and supply chain optimization with fault-tolerant inference pipelines." />
              <IndustryCard icon={Leaf} title="Energy & Commodities" description="Real-time commodity pricing, grid optimization, and carbon market intelligence." />
              <IndustryCard icon={Shield} title="Defense & Government" description="Air-gapped sovereign AI infrastructure for classified data processing and intelligence analysis." />
              <IndustryCard icon={Truck} title="Logistics" description="Route optimization, demand forecasting, and real-time fleet management at ultra-low latency." />
              <IndustryCard icon={GraduationCap} title="Research & Academia" description="High-performance computing infrastructure for quantitative research and data-intensive analysis." />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== SECTION 6: Industry Validated ===== */}
      <section id="performance" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "linear-gradient(180deg, #0E1324 0%, #0B0F1C 100%)" }} data-testid="section-validated">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(0,217,255,0.05) 0%, transparent 50%)" }} />
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <FadeInUp>
              <h2 className="font-bold leading-tight mb-5" style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.035em" }} data-testid="text-validated-headline">
                <span style={{ color: "#E8F0EE" }}>Industry</span><br />
                <span style={{
                  background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>Validated</span>
              </h2>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.1}>
            <div
              className="rounded-xl grid grid-cols-2 lg:grid-cols-4 gap-px mb-12"
              style={{
                background: "rgba(0,245,212,0.06)",
                border: "1px solid rgba(0,245,212,0.1)",
                overflow: "hidden",
                borderRadius: "12px",
              }}
              data-testid="validated-stats"
            >
              <BigStat value="Top 3" label="Performance Tier" sub="Industry benchmark ranking" color="#00F5D4" />
              <BigStat value="99.99%" label="Accuracy Rate" sub="Production measured" color="#00D9FF" />
              <BigStat value="100K+" label="Daily Inferences" sub="Peak throughput capacity" color="#7B61FF" />
              <BigStat value="24/7" label="Operation" sub="Zero downtime guarantee" color="#9D4EDD" />
            </div>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <div className="grid md:grid-cols-3 gap-3">
              <div
                className="rounded-xl p-6 flex flex-col gap-3"
                style={{ background: "rgba(14,19,36,0.7)", border: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} style={{ color: "#00F5D4" }} />
                  <span className="text-sm font-semibold" style={{ color: "#E8F0EE" }}>SEBI Certified</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(232,240,238,0.42)", lineHeight: "1.6" }}>
                  Full compliance certification with the Securities and Exchange Board of India for algorithmic trading infrastructure.
                </p>
              </div>
              <div
                className="rounded-xl p-6 flex flex-col gap-3"
                style={{ background: "rgba(14,19,36,0.7)", border: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} style={{ color: "#7B61FF" }} />
                  <span className="text-sm font-semibold" style={{ color: "#E8F0EE" }}>ADGM Framework</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(232,240,238,0.42)", lineHeight: "1.6" }}>
                  Abu Dhabi Global Market regulatory framework compliance for cross-border financial AI deployment.
                </p>
              </div>
              <div
                className="rounded-xl p-6 flex flex-col gap-3"
                style={{ background: "rgba(14,19,36,0.7)", border: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} style={{ color: "#00D9FF" }} />
                  <span className="text-sm font-semibold" style={{ color: "#E8F0EE" }}>SOC 2 Type II</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(232,240,238,0.42)", lineHeight: "1.6" }}>
                  Enterprise-grade security controls and audit procedures validated by independent third-party assessors.
                </p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== SECTION 7: The Future Starts Here ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "#0B0F1C" }} data-testid="section-future">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <FadeInUp>
            <div
              className="rounded-2xl p-10 lg:p-16 text-center relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(14,19,36,0.95), rgba(5,7,13,0.95))",
                border: "1px solid rgba(0,245,212,0.12)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(0,245,212,0.4), rgba(0,217,255,0.3), transparent)" }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,245,212,0.05) 0%, transparent 60%)" }}
              />

              <div className="relative z-10">
                <h2
                  className="font-bold tracking-tight mb-5 leading-tight"
                  style={{ fontSize: "clamp(28px, 3.5vw, 44px)", letterSpacing: "-0.03em" }}
                  data-testid="text-future-headline"
                >
                  <span style={{ color: "#E8F0EE" }}>The Future</span><br />
                  <span style={{
                    background: "linear-gradient(90deg, #00F5D4, #00D9FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>Starts Here</span>
                </h2>
                <p className="text-sm lg:text-base mb-8 max-w-lg mx-auto" style={{ color: "rgba(232,240,238,0.45)", lineHeight: "1.7" }}>
                  Whether you're evaluating IGRIX for your institution or exploring a sovereign AI infrastructure deployment, our team is ready to demonstrate what first-principles AI infrastructure can do.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-md font-semibold text-sm"
                    style={{
                      background: "linear-gradient(135deg, #00F5D4, #00D9FF)",
                      color: "#05070D",
                      boxShadow: "0 0 32px rgba(0,245,212,0.2)",
                    }}
                    data-testid="button-future-cta"
                  >
                    Request a Demo
                    <ArrowRight size={14} />
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-md font-semibold text-sm"
                    style={{
                      color: "#E8F0EE",
                      border: "1px solid rgba(232,240,238,0.12)",
                      background: "rgba(232,240,238,0.03)",
                    }}
                    data-testid="button-future-learn"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== CONTACT / CTA FOOTER ===== */}
      <section id="contact" className="relative py-20 lg:py-28 overflow-hidden" style={{ background: "linear-gradient(180deg, #0B0F1C 0%, #05070D 100%)" }} data-testid="section-contact">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,245,212,0.04) 0%, transparent 50%)" }} />
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <FadeInUp>
              <div className="text-center mb-10">
                <h2
                  className="font-bold tracking-tight mb-4 leading-tight"
                  style={{ fontSize: "clamp(28px, 3.5vw, 44px)", letterSpacing: "-0.03em", color: "#E8F0EE" }}
                  data-testid="text-contact-headline"
                >
                  Ready to Build the Future?
                </h2>
                <p className="text-sm" style={{ color: "rgba(232,240,238,0.45)" }}>
                  Drop us a line and let's discuss how IgriX can work for you.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <ContactForm />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        className="py-10"
        style={{ borderTop: "1px solid rgba(255,255,255,0.05)", background: "#05070D" }}
        data-testid="footer"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00F5D4, #00D9FF)" }}>
              <span className="text-[8px] font-black" style={{ color: "#05070D" }}>A</span>
            </div>
            <span className="text-sm font-semibold" style={{ color: "rgba(232,240,238,0.4)", letterSpacing: "-0.02em" }}>
              <span>Igri</span><span style={{ color: "#00F5D4" }}>X</span>
            </span>
          </div>

          <div className="flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs transition-colors duration-200"
                style={{ color: "rgba(232,240,238,0.3)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(232,240,238,0.6)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(232,240,238,0.3)")}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="text-xs" style={{ color: "rgba(232,240,238,0.2)" }}>
            2026 Arthaura. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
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
        className="rounded-xl p-10 text-center"
        style={{ background: "rgba(0,245,212,0.04)", border: "1px solid rgba(0,245,212,0.12)" }}
        data-testid="contact-success"
      >
        <CheckCircle2 size={28} style={{ color: "#00F5D4", margin: "0 auto 12px" }} />
        <h3 className="font-bold text-lg mb-2" style={{ color: "#E8F0EE" }}>Message sent.</h3>
        <p className="text-sm" style={{ color: "rgba(232,240,238,0.5)" }}>We'll be in touch within 24 hours.</p>
      </div>
    );
  }

  const inputStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#E8F0EE",
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl p-7 flex flex-col gap-4"
      style={{ background: "rgba(14,19,36,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}
      data-testid="contact-form"
    >
      <div className="grid md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-medium" style={{ color: "rgba(232,240,238,0.45)" }}>Name</label>
          <input
            type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
            placeholder="Your name" className="rounded-md px-3.5 py-2.5 text-sm outline-none transition-all duration-200"
            style={inputStyle}
            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,245,212,0.3)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
            data-testid="input-name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-medium" style={{ color: "rgba(232,240,238,0.45)" }}>Email</label>
          <input
            type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
            placeholder="you@company.com" className="rounded-md px-3.5 py-2.5 text-sm outline-none transition-all duration-200"
            style={inputStyle}
            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,245,212,0.3)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
            data-testid="input-email"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-[11px] font-medium" style={{ color: "rgba(232,240,238,0.45)" }}>Message</label>
        <textarea
          value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required
          placeholder="Tell us about your requirements..." rows={4}
          className="rounded-md px-3.5 py-2.5 text-sm outline-none transition-all duration-200 resize-none"
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,245,212,0.3)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
          data-testid="input-message"
        />
      </div>
      <button
        type="submit" disabled={loading}
        className="mt-1 flex items-center justify-center gap-2 py-3 rounded-md font-semibold text-sm transition-all duration-200"
        style={{
          background: loading ? "rgba(0,245,212,0.4)" : "linear-gradient(135deg, #00F5D4, #00D9FF)",
          color: "#05070D",
          cursor: loading ? "not-allowed" : "pointer",
        }}
        data-testid="button-submit"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: "rgba(5,7,13,0.3)", borderTopColor: "transparent" }} />
            Sending...
          </>
        ) : (
          <>Send Message <ArrowRight size={14} /></>
        )}
      </button>
    </form>
  );
}
