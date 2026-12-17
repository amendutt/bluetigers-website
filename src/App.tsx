import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ShieldCheck,
  Users,
  Building2,
  ClipboardCheck,
  Wrench,
  Clock,
  Award,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Layers,
  TrendingUp,
  BadgeCheck,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { CareersSection } from './components/CareersSection';
import {
  AnimatedUnderlineDoodle,
  CurvedArrowDoodle,
  FloatingDoodleCluster,
  GridPatternDoodle,
  HeroSparkleDoodle,
  SectionOrbitDoodle,
  TigerClawDoodle,
} from './components/Doodles';
import { PORTAL_URL } from './api/recruitment';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    icon: Users,
    title: 'Manpower Staffing & Outsourcing',
    description:
      'Skilled, semi-skilled, and general workforce deployment tailored to government departments, PSUs, and corporate enterprises.',
    tag: 'Core Workforce',
  },
  {
    icon: Building2,
    title: 'Facility & Housekeeping Operations',
    description:
      'End-to-end campus upkeep, commercial complex management, and trained supervisory staff with strict SLA governance.',
    tag: 'Facility Ops',
  },
  {
    icon: Wrench,
    title: 'Technical & Field Maintenance',
    description:
      'Certified electricians, DG operators, lab technicians, and infrastructure maintenance teams ready for mission-critical sites.',
    tag: 'Technical',
  },
  {
    icon: ShieldCheck,
    title: '100% Statutory Compliance',
    description:
      'Full EPF, ESIC, Professional Tax, MLWF, and GST compliance with verifiable challans and transparent audit trails.',
    tag: 'Compliance',
  },
  {
    icon: ClipboardCheck,
    title: 'Digital Attendance & Payroll',
    description:
      'Month-wise locked attendance reconciliation, automated wage computation, and timely bank-disbursed salaries with payslips.',
    tag: 'HRMS Driven',
  },
  {
    icon: Layers,
    title: 'Multi-Site Project Supervision',
    description:
      'Dedicated site coordinators, asset/uniform tracking, and district-wise P&L visibility across every active client contract.',
    tag: 'Pan-India',
  },
];

const INDUSTRIES = [
  'State & Central Government Projects',
  'Housing & Urban Development Authorities',
  'Retail Chains & Distribution Hubs',
  'Testing & Inspection Laboratories',
  'Corporate Campuses & IT Parks',
  'Industrial Warehouses & Logistics',
];

const HIGHLIGHTS = [
  { label: 'Statutory Compliance', value: 100, suffix: '%', note: 'EPF, ESIC, PT & GST' },
  { label: 'Attendance Accuracy', value: 'Real-Time', note: 'Site-locked logs' },
  { label: 'Deployment Model', value: 'Multi-City', note: 'Mumbai, Lucknow & UP' },
  { label: 'Support & SLA', value: '24/7', note: 'Dedicated ops leads' },
];

export function App() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      // Hero stagger entrance
      gsap.from('.gsap-hero-item', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gsap-hero-card', {
        scale: 0.94,
        y: 28,
        opacity: 0,
        duration: 0.85,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Continuous doodle float + gentle rotation
      gsap.to('.gsap-float', {
        y: -14,
        rotation: 5,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.4,
      });

      gsap.to('.gsap-float-reverse', {
        y: 12,
        rotation: -6,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.gsap-spin-slow', {
        rotation: 360,
        duration: 24,
        repeat: -1,
        ease: 'none',
      });

      // Subtle scroll parallax on hero card
      gsap.to('.gsap-hero-parallax', {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // SVG stroke draw-in for underlines and claw marks
      pageRef.current?.querySelectorAll<SVGGeometryElement>('.gsap-draw-path').forEach((path) => {
        const length = path.getTotalLength?.() || 240;
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: path,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Numeric count-up in hero stats
      pageRef.current?.querySelectorAll<HTMLElement>('.gsap-counter').forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || '';
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.4,
          delay: 0.3,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });

      // Scroll-triggered staggered cards
      const animateBatch = (selector: string, triggerSelector: string) => {
        const els = gsap.utils.toArray(selector);
        if (!els.length) return;
        gsap.from(els, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: triggerSelector,
            start: 'top 82%',
            once: true,
          },
        });
      };

      animateBatch('.gsap-about-card', '#about');
      animateBatch('.gsap-service-card', '#services-grid');
      animateBatch('.gsap-industry-pill', '#industries');
      animateBatch('.gsap-why-step', '#why-us-card');
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} id="top" className="min-h-screen bg-slate-50 text-slate-900 overflow-x-clip">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-amber-500 origin-left z-50"
      />

      <Navbar />

      {/* ─── HERO SECTION ─────────────────────────────────────────────────── */}
      <section
        id="hero-section"
        className="hero-mesh relative pt-32 pb-22 sm:pt-40 sm:pb-28 text-white overflow-hidden"
      >
        {/* Ambient Animated Glow Orbs */}
        <motion.div
          animate={{ y: [0, -18, 0], opacity: [0.35, 0.58, 0.35] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 16, 0], opacity: [0.25, 0.48, 0.25] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl"
        />

        {/* Brand Doodles */}
        <GridPatternDoodle className="absolute top-24 left-8 h-32 w-32 text-sky-300/40" />
        <HeroSparkleDoodle className="gsap-float absolute top-28 right-[42%] h-16 w-16 opacity-80 hidden md:block" />
        <TigerClawDoodle className="gsap-float-reverse absolute bottom-10 right-8 h-36 w-36 opacity-50 hidden lg:block" />
        <FloatingDoodleCluster className="gsap-float absolute bottom-8 left-[40%] h-36 w-36 opacity-40 hidden lg:block" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="gsap-hero-item inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-blue-200 backdrop-blur-xs">
                <span className="h-5 w-5 rounded-full bg-white p-0.5 flex items-center justify-center">
                  <img
                    src="/logo-icon.png"
                    alt="BlueTigers Crest"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span>BlueTigers Ventures Private Limited</span>
                <BadgeCheck className="h-4 w-4 text-amber-400" />
              </div>

              <h1 className="gsap-hero-item text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Precision Workforce &{' '}
                <span className="relative inline-block bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                  Enterprise Operations
                  <AnimatedUnderlineDoodle className="absolute -bottom-3 left-0 w-full h-5" />
                </span>
              </h1>

              <p className="gsap-hero-item max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed pt-1">
                We empower government institutions, retail networks, and corporate facilities with
                verified manpower, seamless site supervision, and 100% statutory-compliant payroll
                management.
              </p>

              <div className="gsap-hero-item relative flex flex-wrap items-center gap-4 pt-2">
                <motion.a
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="#careers"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/35 hover:from-blue-500 hover:to-sky-400 transition-all"
                >
                  <Briefcase className="h-4 w-4" /> Explore Open Roles
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/15 transition-all"
                >
                  Our Capabilities
                </motion.a>
                <CurvedArrowDoodle className="hidden sm:block h-14 w-24 text-amber-300/75 -ml-2 -mt-6" />
              </div>

              <div className="gsap-hero-item grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
                {HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="group">
                    {typeof item.value === 'number' ? (
                      <p
                        className="gsap-counter text-xl sm:text-2xl font-extrabold text-white"
                        data-target={item.value}
                        data-suffix={item.suffix || ''}
                      >
                        0{item.suffix}
                      </p>
                    ) : (
                      <p className="text-xl sm:text-2xl font-extrabold text-white">{item.value}</p>
                    )}
                    <p className="text-xs font-semibold text-blue-200">{item.label}</p>
                    <p className="text-[11px] text-slate-400">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Executive Card */}
            <div className="lg:col-span-5 gsap-hero-card gsap-hero-parallax relative">
              <div className="gsap-spin-slow pointer-events-none -top-8 -right-8 absolute h-24 w-24 rounded-full border border-dashed border-amber-400/35 hidden sm:block" />
              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-8 backdrop-blur-md shadow-2xl space-y-6 relative overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="flex items-center gap-3.5">
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.06 }}
                      className="h-12 w-12 rounded-2xl bg-white p-2 flex items-center justify-center shadow-md"
                    >
                      <img
                        src="/logo-icon.png"
                        alt="BlueTigers Icon"
                        className="h-full w-full object-contain"
                      />
                    </motion.div>
                    <div>
                      <p className="text-sm font-bold text-white">BlueTigers Operations Hub</p>
                      <p className="text-xs text-blue-200">Verified Staffing & Compliance</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Hiring Live
                  </span>
                </div>

                <div className="space-y-3.5">
                  {[
                    {
                      icon: ShieldCheck,
                      title: 'Zero-Defect Statutory Audits',
                      desc: 'EPF, ESIC, PT, MLWF & GST reconciled every cycle.',
                    },
                    {
                      icon: Clock,
                      title: 'Rapid Site Mobilization',
                      desc: 'Vetted skilled, semi-skilled & supervisory teams onboarded fast.',
                    },
                    {
                      icon: TrendingUp,
                      title: 'Transparent Client Reporting',
                      desc: 'Monthly attendance sheets, payroll registers & live P&L tracking.',
                    },
                  ].map((feat) => (
                    <motion.div
                      key={feat.title}
                      whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.09)' }}
                      className="flex items-start gap-3.5 rounded-2xl bg-white/5 border border-white/10 p-3.5 transition-colors"
                    >
                      <div className="rounded-xl bg-blue-500/20 p-2 text-blue-300 shrink-0">
                        <feat.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{feat.title}</p>
                        <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.a
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  href="#careers"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-slate-900 py-3 text-xs font-bold hover:bg-blue-50 transition-colors shadow-md"
                >
                  Apply for Open Positions <ArrowRight className="h-3.5 w-3.5" />
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT SECTION ────────────────────────────────────────────────── */}
      <section id="about" className="relative py-20 sm:py-24 bg-white overflow-hidden">
        <SectionOrbitDoodle className="gsap-float absolute -top-2 right-12 h-24 w-44 opacity-60 hidden lg:block" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" /> About BlueTigers Ventures
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Built on Accountability, Workforce Welfare & Operational Rigor
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                <strong>BlueTigers Ventures Private Limited</strong> partners with public sector
                undertakings, retail enterprises, testing laboratories, and corporate offices to
                deliver dependable manpower and managed facility services.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                From onboarding verified talent and issuing company uniforms to reconciling site
                attendance and statutory remissions, our integrated HRMS platform guarantees full
                visibility for both our clients and our deployed staff.
              </p>

              <div className="pt-2 flex items-center gap-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 inline-flex items-center gap-3 shadow-2xs">
                  <img
                    src="/logo.png"
                    alt="BlueTigers Ventures Logo"
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <p className="text-xs text-slate-500 leading-snug max-w-xs">
                  Trusted corporate & PSU staffing partner delivering verified compliance across India.
                </p>
              </div>
            </motion.div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Award,
                  title: 'Verified Workforce',
                  text: 'KYC, UAN, ESIC, and bank verification completed before deployment.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Timely Payouts',
                  text: 'Structured salary cycles with digital payslips and zero ambiguity.',
                },
                {
                  icon: Building2,
                  title: 'Client-Centric SLAs',
                  text: 'Dedicated account leads for every principal client and project site.',
                },
                {
                  icon: Users,
                  title: 'Career Growth',
                  text: 'Continuous opportunities across skilled, technical, and supervisory roles.',
                },
              ].map((card) => (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -4, scale: 1.015 }}
                  className="gsap-about-card rounded-2xl border border-slate-200 bg-slate-50/75 p-5 space-y-2.5 hover:border-blue-300 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="h-10 w-10 rounded-xl bg-blue-600/10 text-blue-700 flex items-center justify-center">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{card.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES SECTION ─────────────────────────────────────────────── */}
      <section
        id="services"
        className="relative py-20 sm:py-24 bg-slate-50 border-t border-slate-200/80 overflow-hidden"
      >
        <GridPatternDoodle className="absolute bottom-6 left-6 h-28 w-28 text-slate-400/50" />
        <FloatingDoodleCluster className="gsap-float-reverse absolute top-10 right-8 h-36 w-36 opacity-50 hidden lg:block" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl space-y-3 mb-12"
          >
            <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-700">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              End-to-End Staffing &{' '}
              <span className="relative inline-block">
                Managed Site Solutions
                <AnimatedUnderlineDoodle className="absolute -bottom-2.5 left-0 w-full h-4" />
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 pt-1">
              Scalable workforce deployment backed by statutory compliance and transparent monthly
              reporting.
            </p>
          </motion.div>

          <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <motion.div
                key={service.title}
                whileHover={{ y: -5 }}
                className="gsap-service-card group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-slate-900 group-hover:bg-blue-600 text-white flex items-center justify-center transition-colors">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {service.tag}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INDUSTRIES & WHY US ──────────────────────────────────────────── */}
      <section id="industries" className="relative py-20 bg-white border-t border-slate-200/80 overflow-hidden">
        <HeroSparkleDoodle className="gsap-float absolute top-8 left-10 h-14 w-14 opacity-50 hidden lg:block" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="why-us" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
                Industries & Coverage
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Trusted Across Public & Private Sectors
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Our operational teams manage active deployments across Uttar Pradesh, Maharashtra,
                Delhi NCR, and regional hubs—maintaining strict compliance and service continuity.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {INDUSTRIES.map((ind) => (
                  <motion.div
                    key={ind}
                    whileHover={{ x: 3 }}
                    className="gsap-industry-pill flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:border-emerald-300 transition-colors"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{ind}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div
              id="why-us-card"
              className="lg:col-span-6 relative rounded-3xl bg-slate-900 text-white p-8 sm:p-10 space-y-6 shadow-xl overflow-hidden"
            >
              <TigerClawDoodle className="absolute -bottom-4 -right-4 h-28 w-28 opacity-40" />
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold">Why Organizations Choose BlueTigers</h3>
                <div className="h-10 w-10 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                  <img src="/logo-icon.png" alt="BlueTigers Icon" className="h-full w-full object-contain" />
                </div>
              </div>
              <div className="space-y-4 relative">
                {[
                  {
                    step: '01',
                    title: 'Structured Hiring & Fast Onboarding',
                    desc: 'Open positions go live instantly from our HR portal and direct website applications flow straight into screening.',
                  },
                  {
                    step: '02',
                    title: 'Audit-Ready Billing & Payroll',
                    desc: 'Every attendance log, overtime adjustment, EPF/ESIC contribution, and tax deduction is tracked cleanly.',
                  },
                  {
                    step: '03',
                    title: 'Dedicated Site Accountability',
                    desc: 'Regional coordinators ensure zero downtime, uniform standards, and prompt employee grievance resolution.',
                  },
                ].map((item) => (
                  <div key={item.step} className="gsap-why-step flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/15 border border-amber-400/25 rounded-lg px-2.5 py-1">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{item.title}</p>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LIVE CAREERS SECTION ─────────────────────────────────────────── */}
      <CareersSection />

      {/* ─── CONTACT & FOOTER ─────────────────────────────────────────────── */}
      <footer id="contact" className="relative bg-slate-950 text-slate-300 pt-16 pb-10 overflow-hidden">
        <SectionOrbitDoodle className="absolute top-4 right-8 h-24 w-44 opacity-25" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
            <div className="md:col-span-5 space-y-4">
              <img
                src="/logo-white.svg"
                alt="BlueTigers Ventures Private Limited"
                className="h-11 w-auto object-contain"
              />
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                BlueTigers Ventures Private Limited — Enterprise workforce solutions, facility
                management, statutory compliance, and talent acquisition across India.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Quick Links</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="#careers" className="hover:text-white transition-colors">
                    Open Careers
                  </a>
                </li>
                <li>
                  <a
                    href={PORTAL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    HRMS Admin Portal
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Corporate Contact
              </h4>
              <div className="space-y-2.5 text-xs text-slate-400">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra 400051</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>careers@bluetigers.in</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>+91 22 6677 8899</span>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} BlueTigers Ventures Private Limited. All rights reserved.</p>
            <p>Powered by BlueTigers HRMS Recruitment API</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
