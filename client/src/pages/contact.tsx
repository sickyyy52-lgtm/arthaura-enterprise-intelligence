import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { Link } from "wouter";
import { SiLinkedin, SiWhatsapp, SiInstagram } from "react-icons/si";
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

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "IGRIX", href: "/igrix" },
  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/contact" },
];

function FormField({
  label,
  type,
  value,
  onChange,
  placeholder,
  testId,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  testId: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        className="text-xs font-medium"
        style={{ color: "rgba(232,240,238,0.5)" }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        placeholder={placeholder}
        className="form-input-field w-full rounded-md px-4 py-3 text-sm outline-none"
        style={{
          background: "rgba(232,240,238,0.04)",
          border: "1px solid rgba(232,240,238,0.1)",
          color: "#E8F0EE",
        }}
        data-testid={testId}
      />
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    org: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const subject = encodeURIComponent(`Inquiry from ${form.name} — ${form.org}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nOrganisation: ${form.org}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:shelar.aditya@arthaura.com?subject=${subject}&body=${body}`;
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: TIMING.standard, ease: EASE_REVEAL }}
        className="rounded-2xl p-12 text-center"
        style={{
          background: "rgba(0,245,212,0.04)",
          border: "1px solid rgba(0,245,212,0.15)",
        }}
        data-testid="contact-success"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE_REVEAL }}
          className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{
            background: "rgba(0,245,212,0.1)",
            border: "1px solid rgba(0,245,212,0.2)",
          }}
        >
          <CheckCircle2 size={24} style={{ color: "#00F5D4" }} />
        </motion.div>
        <h3
          className="font-bold text-xl mb-3"
          style={{ color: "#E8F0EE" }}
        >
          Message received.
        </h3>
        <p
          className="text-sm"
          style={{ color: "rgba(232,240,238,0.5)" }}
        >
          Our enterprise team will respond within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl p-5 sm:p-8 lg:p-10 flex flex-col gap-4 text-left"
      style={{
        background: "rgba(14,19,36,0.9)",
        border: "1px solid rgba(232,240,238,0.06)",
      }}
      data-testid="contact-form"
    >
      <div className="grid md:grid-cols-2 gap-4">
        <FormField
          label="Full Name"
          type="text"
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          placeholder="Jane Smith"
          testId="input-name"
        />
        <FormField
          label="Organisation"
          type="text"
          value={form.org}
          onChange={(v) => setForm({ ...form, org: v })}
          placeholder="Your Institution"
          testId="input-org"
        />
      </div>

      <FormField
        label="Enterprise Email"
        type="email"
        value={form.email}
        onChange={(v) => setForm({ ...form, email: v })}
        placeholder="jane@institution.com"
        testId="input-email"
      />

      <div className="flex flex-col gap-2">
        <label
          className="text-xs font-medium"
          style={{ color: "rgba(232,240,238,0.5)" }}
        >
          Message
        </label>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
          placeholder="Describe your infrastructure requirements or inquiry..."
          rows={4}
          className="form-input-field w-full rounded-md px-4 py-3 text-sm outline-none resize-none"
          style={{
            background: "rgba(232,240,238,0.04)",
            border: "1px solid rgba(232,240,238,0.1)",
            color: "#E8F0EE",
          }}
          data-testid="input-message"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`mt-2 flex items-center justify-center gap-2 py-3.5 rounded-md font-semibold text-sm ${loading ? "" : "cta-primary"}`}
        style={{
          background: loading
            ? "rgba(0,245,212,0.5)"
            : "linear-gradient(135deg, #00F5D4, #00D9FF)",
          color: "#05070D",
          cursor: loading ? "not-allowed" : "pointer",
        }}
        data-testid="button-contact-submit"
      >
        {loading ? (
          <>
            <div
              className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin"
              style={{
                borderColor: "rgba(5,7,13,0.3)",
                borderTopColor: "transparent",
              }}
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

export default function ContactPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
        data-testid="section-contact"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 70% 50% at 50% 30%, rgba(0,245,212,0.04) 0%, transparent 70%),
              radial-gradient(ellipse 50% 40% at 80% 20%, rgba(0,217,255,0.03) 0%, transparent 60%),
              linear-gradient(180deg, #05070D 0%, #0B0F1C 40%, #0E1324 70%, #05070D 100%)
            `,
          }}
        />

        <ParallaxGlow color="#00F5D4" size={600} x="50%" y="40%" opacity={0.06} speed={0.3} />
        <ParallaxGlow color="#00D9FF" size={400} x="10%" y="70%" opacity={0.05} speed={0.2} />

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

          <div className="max-w-2xl mx-auto text-center">
            <FadeInUp>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-px w-10" style={{ background: "#00F5D4" }} />
                <span
                  className="text-xs font-semibold tracking-[0.22em] uppercase"
                  style={{ color: "#00F5D4" }}
                >
                  Contact
                </span>
                <div className="h-px w-10" style={{ background: "#00F5D4" }} />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <h1
                className="font-bold tracking-tight mb-6 leading-tight"
                style={{
                  fontSize: "clamp(32px, 4.5vw, 56px)",
                  letterSpacing: "-0.03em",
                  color: "#E8F0EE",
                }}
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
                  our AI?
                </span>
              </h1>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <p
                className="text-base lg:text-lg mb-12 leading-relaxed"
                style={{
                  color: "rgba(232,240,238,0.5)",
                  lineHeight: "1.75",
                }}
              >
                Whether you're evaluating IGRIX for your institution or
                exploring a bespoke infrastructure deployment, our team
                responds to qualified enterprise inquiries within 24
                hours.
              </p>
            </FadeInUp>

            <FadeInUp delay={0.3}>
              <ContactForm />
            </FadeInUp>
          </div>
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
