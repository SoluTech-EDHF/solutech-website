"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface CohortStatus {
  isOpen: boolean;
  cohortTitle: string;
  activeCohort: string;
}

const COUNTRY_CODES = [
  { code: "+234", label: "🇳🇬 +234 (Nigeria)" },
  { code: "+1", label: "🇺🇸 +1 (US / Canada)" },
  { code: "+44", label: "🇬🇧 +44 (UK)" },
  { code: "+233", label: "🇬🇭 +233 (Ghana)" },
  { code: "+254", label: "🇰🇪 +254 (Kenya)" },
  { code: "+27", label: "🇿🇦 +27 (South Africa)" },
  { code: "+971", label: "🇦🇪 +971 (UAE)" },
  { code: "+", label: "🌐 Other Country Code" },
];

const SKILL_TRACKS = [
  {
    id: "Frontend Web Development",
    title: "Frontend Web Development",
    desc: "HTML, CSS, JavaScript, Tailwind, and React. Build modern, responsive user interfaces.",
    badge: "Most Popular",
  },
  {
    id: "Backend Development",
    title: "Backend Development",
    desc: "Server architecture, APIs, Node.js, databases, and secure authentication systems.",
    badge: "High Demand",
  },
  {
    id: "UI/UX Design",
    title: "UI/UX Design",
    desc: "User research, wireframing, prototyping, and modern design systems with Figma.",
    badge: "Creative Tech",
  },
];

const HEARD_FROM_OPTIONS = [
  "Instagram",
  "Facebook",
  "LinkedIn",
  "A friend",
  "Other",
];

const inputClass =
  "w-full border border-gray-200 rounded-xl px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#9967CC] focus:ring-1 focus:ring-[#9967CC] bg-white transition-all";

export default function ApplyPage() {
  const [cohortStatus, setCohortStatus] = useState<CohortStatus>({
    isOpen: true,
    cohortTitle: "Cohort 3",
    activeCohort: "cohort 3",
  });
  const [loadingStatus, setLoadingStatus] = useState(true);

  // Form states
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    countryCode: "+234",
    phoneNumber: "",
    skill: "Frontend Web Development",
    ageRange: "18-25",
    commit3Months: "Yes",
    hasLaptop: "Yes",
    whySelected: "",
    heardFrom: "",
    botField: "", // Anti-bot honeypot
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Check application status on mount
  useEffect(() => {
    async function checkStatus() {
      try {
        const res = await fetch("/api/apply");
        const data = await res.json();
        if (typeof data.isOpen === "boolean") {
          setCohortStatus({
            isOpen: data.isOpen,
            cohortTitle: data.cohortTitle || data.activeCohort || "Cohort 3",
            activeCohort: data.activeCohort || "cohort 3",
          });
        }
      } catch (err) {
        console.error("Failed to fetch cohort status", err);
      } finally {
        setLoadingStatus(false);
      }
    }
    checkStatus();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // form verification
    if (!form.fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!form.phoneNumber.trim()) {
      setErrorMessage("Please enter your phone number.");
      return;
    }
    if (!form.whySelected.trim()) {
      setErrorMessage("Please tell us why you should be selected for this cohort.");
      return;
    }
    if (!form.heardFrom) {
      setErrorMessage("Please select how you heard about SoluTech.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Something went wrong. Please check your details.");
      }

      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again or reach out to solutech547@gmail.com."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#006D5B] bg-[#006D5B]/10 rounded-full mb-3">
            {cohortStatus.cohortTitle} Admissions
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Apply for Tech Training
          </h1>
          <p className="mt-3 text-base text-gray-600 max-w-xl mx-auto">
            Take the leap into tech. Master in-demand skills through hands-on learning, 
            mentorship, and real-world projects.
          </p>
        </div>

        {/* Loading state indicator */}
        {loadingStatus ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
            <div className="inline-block animate-spin w-8 h-8 border-4 border-[#006D5B] border-t-transparent rounded-full mb-4" />
            <p className="text-gray-500 text-sm">Checking admission status...</p>
          </div>
        ) : !cohortStatus.isOpen ? (
          /* Applications Closed Card */
          <div className="bg-white rounded-2xl p-10 sm:p-14 text-center shadow-sm border border-gray-200">
            <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
              ⏳
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Applications for {cohortStatus.cohortTitle} are Closed
            </h2>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
              We have reached full capacity for the current cohort. Stay connected with us 
              to know as soon as the next cohort opens!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3 bg-[#006D5B] text-white font-medium rounded-xl hover:bg-[#005a4a] transition-colors"
              >
                Contact Admissions Team
              </Link>
              <Link
                href="/"
                className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
              >
                Back to Homepage
              </Link>
            </div>
          </div>
        ) : status === "success" ? (
          /* Success Screen */
          <div className="bg-white rounded-2xl p-10 sm:p-14 text-center shadow-sm border border-emerald-100">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
              ✓
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Application Received!
            </h2>
            <p className="text-gray-600 max-w-lg mx-auto mb-6">
              Thank you for applying, <span className="font-semibold text-gray-900">{form.fullName}</span>. 
              We have received your application for <span className="font-semibold text-[#006D5B]">{form.skill}</span>.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 max-w-md mx-auto mb-8 text-left text-sm text-gray-600 space-y-2">
              <p className="font-semibold text-gray-900">What happens next?</p>
              <p>1. Our admissions team will review your application.</p>
              <p>2. You will receive an email at <span className="font-medium text-gray-900">{form.email}</span> with screening details.</p>
              <p>3. Successful applicants will be invited to the cohort onboarding session.</p>
            </div>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-[#006D5B] text-white font-medium rounded-xl hover:bg-[#005a4a] transition-colors"
            >
              Back to SoluTech Home
            </Link>
          </div>
        ) : (
          /* The Form */
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-10 flex flex-col gap-10"
          >
            {/* Honeypot field (hidden from real users to catch automated bots) */}
            <input
              type="text"
              name="botField"
              value={form.botField}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {/* Error Notification */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-start gap-2">
                <span className="font-bold text-red-800">⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Section 1: Personal Information */}
            <div className="flex flex-col gap-5">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-xl font-bold text-gray-900">1. Personal Information</h2>
                <p className="text-sm text-gray-500">Provide your contact details so we can reach you.</p>
              </div>

              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className={inputClass}
                  required
                />
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. johndoe@gmail.com"
                  className={inputClass}
                  required
                />
                <span className="text-xs text-gray-500">
                  Please use an active email. All admission notices and cohort links will be sent here.
                </span>
              </div>

              {/* Phone Number with Country Code */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">
                  Phone / WhatsApp Number <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <select
                    name="countryCode"
                    value={form.countryCode}
                    onChange={handleChange}
                    className="sm:w-56 border border-gray-200 rounded-xl px-3 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#9967CC] bg-white"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    name="phoneNumber"
                    type="tel"
                    value={form.phoneNumber}
                    onChange={handleChange}
                    placeholder="e.g. 08012345678"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Age Range */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Age Range <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {["14-17", "18-25"].map((range) => {
                    const selected = form.ageRange === range;
                    return (
                      <label
                        key={range}
                        className={`flex items-center justify-center p-3 rounded-xl border text-sm font-medium cursor-pointer transition-all ${
                          selected
                            ? "border-[#006D5B] bg-[#006D5B]/5 text-[#006D5B] ring-1 ring-[#006D5B]"
                            : "border-gray-200 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="ageRange"
                          value={range}
                          checked={selected}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        {range} years old
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Section 2: Skill Choice & Commitment */}
            <div className="flex flex-col gap-5">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-xl font-bold text-gray-900">2. Track Selection & Commitment</h2>
                <p className="text-sm text-gray-500">Select the tech skill you want to master.</p>
              </div>

              {/* Skill Track Cards */}
              <div className="flex flex-col gap-3">
                <label className="text-sm font-semibold text-gray-700">
                  Choose Your Skill Track <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {SKILL_TRACKS.map((t) => {
                    const selected = form.skill === t.id;
                    return (
                      <label
                        key={t.id}
                        className={`relative flex flex-col p-4 rounded-xl border cursor-pointer transition-all ${
                          selected
                            ? "border-[#006D5B] bg-[#006D5B]/5 shadow-sm ring-1 ring-[#006D5B]"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <input
                          type="radio"
                          name="skill"
                          value={t.id}
                          checked={selected}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-gray-900">{t.title}</span>
                          <span className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-[#9967CC]/15 text-[#9967CC]">
                            {t.badge}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-500">{t.desc}</p>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 3 Months Commitment */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Will you be able to commit 3 months to learn? <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {["Yes", "No"].map((option) => {
                    const selected = form.commit3Months === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-center justify-center p-3 rounded-xl border text-sm font-medium cursor-pointer transition-all ${
                          selected
                            ? "border-[#006D5B] bg-[#006D5B]/5 text-[#006D5B] ring-1 ring-[#006D5B]"
                            : "border-gray-200 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="commit3Months"
                          value={option}
                          checked={selected}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        {option === "Yes" ? "Yes, I can commit" : "No"}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Has Laptop */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Do you have a personal laptop for training? <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {["Yes", "No"].map((option) => {
                    const selected = form.hasLaptop === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-center justify-center p-3 rounded-xl border text-sm font-medium cursor-pointer transition-all ${
                          selected
                            ? "border-[#006D5B] bg-[#006D5B]/5 text-[#006D5B] ring-1 ring-[#006D5B]"
                            : "border-gray-200 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="hasLaptop"
                          value={option}
                          checked={selected}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        {option === "Yes" ? "Yes, I have a laptop" : "No, I do not"}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Section 3: Motivation & Background */}
            <div className="flex flex-col gap-5">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-xl font-bold text-gray-900">3. Motivation & Referral</h2>
                <p className="text-sm text-gray-500">Help us understand your drive and aspirations.</p>
              </div>

              {/* Why Selected */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">
                  Why should you be selected to learn this skill? <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="whySelected"
                  value={form.whySelected}
                  onChange={handleChange}
                  placeholder="Share your goals, previous exposure to tech (if any), and what you hope to build or achieve during this cohort..."
                  rows={4}
                  className={inputClass}
                  required
                />
              </div>

              {/* How Did You Hear About SoluTech */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">
                  How did you hear about SoluTech? <span className="text-red-500">*</span>
                </label>
                <select
                  name="heardFrom"
                  value={form.heardFrom}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base text-gray-800 focus:outline-none focus:border-[#9967CC] bg-white transition-colors"
                  required
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {HEARD_FROM_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full cursor-pointer bg-[#006D5B] text-white py-4 px-6 rounded-xl text-base font-semibold hover:bg-[#005a4a] transition-all shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === "submitting" ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>Submit Application →</>
                )}
              </button>
              <p className="text-center text-xs text-gray-400 mt-3">
                By submitting, you agree to receive communications regarding your cohort application.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
