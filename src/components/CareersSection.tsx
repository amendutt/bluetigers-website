import { useEffect, useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Briefcase,
  MapPin,
  IndianRupee,
  Search,
  ArrowRight,
  CheckCircle2,
  Building2,
  X,
  Send,
  RefreshCw,
  AlertCircle,
  Loader2,
  Sparkles,
  Upload,
  FileText,
} from 'lucide-react';
import { fetchOpenJobs, submitJobApplication, type PublicJob } from '../api/recruitment';
import {
  AnimatedUnderlineDoodle,
  FloatingDoodleCluster,
  GridPatternDoodle,
  HeroSparkleDoodle,
} from './Doodles';

gsap.registerPlugin(ScrollTrigger);

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function CareersSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [jobs, setJobs] = useState<PublicJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedJob, setSelectedJob] = useState<PublicJob | null>(null);
  const [submittedBanner, setSubmittedBanner] = useState<{
    applicantName: string;
    jobTitle: string;
  } | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    experience: '',
    current_location: '',
    notes: '',
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const loadJobs = async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const list = await fetchOpenJobs();
      setJobs(list);
    } catch (err: any) {
      const status = err?.response?.status;
      setFetchError(
        status === 401
          ? 'Public recruitment endpoint is awaiting deployment on the backend server. Please deploy the updated bluetigers-backend or point VITE_API_URL to your local backend.'
          : err?.response?.data?.message ||
              'Unable to connect to the recruitment server right now. Please try again shortly.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.careers-doodle-float', {
        y: -12,
        rotation: 6,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      sectionRef.current?.querySelectorAll<SVGGeometryElement>('.gsap-draw-path').forEach((path) => {
        const len = path.getTotalLength?.() || 220;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: path,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const departments = useMemo(() => {
    const depts = new Set<string>();
    jobs.forEach((j) => {
      if (j.department) depts.add(j.department);
    });
    return ['All', ...Array.from(depts)];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesDept =
        selectedDept === 'All' || (job.department || '').toLowerCase() === selectedDept.toLowerCase();
      if (!matchesDept) return false;
      if (!q) return true;
      return (
        (job.title || '').toLowerCase().includes(q) ||
        (job.location || '').toLowerCase().includes(q) ||
        (job.department || '').toLowerCase().includes(q) ||
        (job.required_skills || '').toLowerCase().includes(q) ||
        (job.client?.name || '').toLowerCase().includes(q)
      );
    });
  }, [jobs, searchTerm, selectedDept]);

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setResumeFile(null);
      return;
    }
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!['pdf', 'doc', 'docx'].includes(ext)) {
      setSubmitError('Please upload your resume in PDF, DOC, or DOCX format.');
      e.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setSubmitError('Resume file size must be 5 MB or less.');
      e.target.value = '';
      return;
    }
    setSubmitError(null);
    setResumeFile(file);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    if (!form.name.trim() || !form.email.trim()) {
      setSubmitError('Please enter your full name and email address.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      await submitJobApplication({
        job_opening_id: selectedJob.id,
        name: form.name.trim(),
        email: form.email.trim(),
        mobile: form.mobile.trim() || undefined,
        experience: form.experience.trim() || undefined,
        current_location: form.current_location.trim() || undefined,
        resumeFile,
        notes: form.notes.trim() || undefined,
        source: 'website',
      });
      setSubmittedBanner({
        applicantName: form.name.trim(),
        jobTitle: selectedJob.title,
      });
      setSelectedJob(null);
      setResumeFile(null);
      setForm({
        name: '',
        email: '',
        mobile: '',
        experience: '',
        current_location: '',
        notes: '',
      });
    } catch (err: any) {
      setSubmitError(
        err?.response?.data?.message || err?.message || 'Submission failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="careers"
      className="relative py-24 bg-gradient-to-b from-slate-50 via-blue-50/35 to-slate-50 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Decorative Brand Doodles */}
      <GridPatternDoodle className="absolute top-8 right-8 h-32 w-32 text-blue-500/40" />
      <FloatingDoodleCluster className="careers-doodle-float absolute -left-8 bottom-16 h-40 w-40 opacity-50" />
      <HeroSparkleDoodle className="careers-doodle-float hidden md:block absolute top-16 right-1/3 h-14 w-14 opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" /> Careers at BlueTigers
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              <span className="relative inline-block">
                Open Positions
                <AnimatedUnderlineDoodle className="absolute -bottom-2.5 left-0 w-full h-4" />
              </span>{' '}
              Across Our Sites
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
              Apply directly for active client deployments and corporate roles—no login required.
              Applications flow straight into our HR portal with instant confirmation emails.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search role, skill, city..."
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-800 shadow-xs focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <button
              type="button"
              onClick={loadJobs}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
          </div>
        </motion.div>

        {/* Department Filter Pills */}
        {departments.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {departments.map((dept) => {
              const active = selectedDept === dept;
              return (
                <motion.button
                  key={dept}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedDept(dept)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {dept}
                </motion.button>
              );
            })}
          </div>
        )}

        {/* Confirmation Banner */}
        <AnimatePresence>
          {submittedBanner && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex items-start justify-between gap-4 shadow-xs"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-emerald-950">
                    Application Received for {submittedBanner.jobTitle}!
                  </h4>
                  <p className="text-xs text-emerald-800 mt-1">
                    Thank you, {submittedBanner.applicantName}. Your profile is now visible to our HR
                    recruitment team on the portal, and a confirmation email has been dispatched.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedBanner(null)}
                className="rounded-lg p-1 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Job Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 rounded-2xl border border-slate-200 bg-white p-6 animate-pulse flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="h-5 w-2/3 rounded bg-slate-200" />
                  <div className="h-3.5 w-1/2 rounded bg-slate-100" />
                  <div className="h-12 w-full rounded bg-slate-100 mt-4" />
                </div>
                <div className="h-9 w-28 rounded-lg bg-slate-200 self-end" />
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div className="rounded-3xl border border-amber-200 bg-white/90 backdrop-blur-xs p-8 sm:p-10 text-center space-y-4 shadow-sm max-w-2xl mx-auto">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-amber-50 border border-amber-200 p-2 flex items-center justify-center">
              <img src="/logo-icon.png" alt="BlueTigers" className="h-full w-full object-contain" />
            </div>
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-amber-950 flex items-center justify-center gap-1.5">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                Recruitment Feed Notice
              </p>
              <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">{fetchError}</p>
            </div>
            <button
              type="button"
              onClick={loadJobs}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Try Again
            </button>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center space-y-2">
            <Briefcase className="h-8 w-8 text-slate-400 mx-auto" />
            <p className="text-base font-semibold text-slate-800">No matching open positions</p>
            <p className="text-xs text-slate-500">
              Try clearing your search filter or check back soon for new openings.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job, idx) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.25) }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      {job.department || 'Operations'}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {job.positions || 1} Opening{(job.positions || 1) > 1 ? 's' : ''}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                      <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{job.client?.name || 'BlueTigers Ventures'}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-blue-500" />
                      {job.location || 'Pan India'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-slate-800">
                      <IndianRupee className="h-3.5 w-3.5 text-emerald-600" />
                      {inr.format(Number(job.salary_min) || 0)} – {inr.format(Number(job.salary_max) || 0)}
                    </span>
                  </div>

                  {job.required_skills && (
                    <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                      <span className="font-semibold text-slate-700">Skills: </span>
                      {job.required_skills}
                    </p>
                  )}

                  {job.description && (
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {job.description}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-400">Direct HR Review</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitError(null);
                      setResumeFile(null);
                      setSelectedJob(job);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white group-hover:bg-blue-600 transition-colors cursor-pointer"
                  >
                    Apply Now <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Animated Application Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
            onClick={() => !submitting && setSelectedJob(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            >
              <div className="bg-slate-900 px-6 py-4 text-white flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                    <img src="/logo-icon.png" alt="BlueTigers" className="h-full w-full object-contain" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-blue-300 font-semibold">
                      Apply Online
                    </span>
                    <h3 className="text-lg font-bold mt-0.5 leading-tight">{selectedJob.title}</h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {selectedJob.client?.name || 'BlueTigers Ventures'} •{' '}
                      {selectedJob.location || 'India'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => !submitting && setSelectedJob(null)}
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleApplySubmit} className="p-6 space-y-4">
                {submitError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Experience
                    </label>
                    <input
                      type="text"
                      value={form.experience}
                      onChange={(e) => setForm({ ...form, experience: e.target.value })}
                      placeholder="e.g. 3 years"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Current City
                    </label>
                    <input
                      type="text"
                      value={form.current_location}
                      onChange={(e) => setForm({ ...form, current_location: e.target.value })}
                      placeholder="e.g. Mumbai"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Upload Resume / CV (optional — PDF, DOC, DOCX up to 5 MB)
                  </label>
                  {resumeFile ? (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="h-8 w-8 rounded-lg bg-blue-600/10 text-blue-700 flex items-center justify-center shrink-0">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-800 truncate">
                            {resumeFile.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {(resumeFile.size / 1024).toFixed(0)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setResumeFile(null)}
                        aria-label="Remove uploaded resume"
                        className="rounded-lg p-1 text-slate-500 hover:bg-white hover:text-rose-600 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-3 text-xs text-slate-600 hover:border-blue-400 hover:bg-blue-50/40 transition-colors cursor-pointer">
                      <Upload className="h-4 w-4 text-blue-600 shrink-0" />
                      <span>
                        <span className="font-semibold text-blue-700">Choose a file</span> or browse
                        PDF / DOC / DOCX
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleResumeChange}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Skills & Cover Note
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Highlight your relevant experience and availability"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => setSelectedJob(null)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" /> Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" /> Submit Application
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
