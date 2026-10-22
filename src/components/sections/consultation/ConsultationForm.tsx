"use client";

import { useState } from "react";
import Link from "next/link";

const services = [
  "Website Development",
  "UI/UX Design",
  "Skills Training",
  "Digital Consulting",
];

const times = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

const inputClass =
  "w-full border border-gray-200 rounded-lg px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#9967CC] bg-white transition-colors";

const empty = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  date: "",
  time: "",
  info: "",
};

export default function ConsultationForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!form.firstName.trim()) {
      setErrorMessage("Please enter your first name.");
      return;
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!form.service) {
      setErrorMessage("Please select a service type.");
      return;
    }
    if (!form.date) {
      setErrorMessage("Please select your preferred date.");
      return;
    }
    if (!form.time) {
      setErrorMessage("Please select your preferred time.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to submit consultation request.");
      }

      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "We couldn't schedule your consultation right now. Please try again or reach out to solutech547@gmail.com."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200 py-8 text-center px-4">
        <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#006D5B] bg-[#006D5B]/10 rounded-full mb-2">
          1-on-1 Strategy Session
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
          Book a Free Consultation
        </h1>
        <p className="mt-2 text-sm text-gray-500 max-w-md mx-auto">
          Schedule a time with our digital transformation experts to discuss your project needs.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {status === "success" ? (
          <div className="bg-white rounded-2xl p-8 sm:p-12 text-center shadow-sm border border-emerald-100">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
              ✓
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Consultation Scheduled!
            </h2>
            <p className="text-gray-600 max-w-lg mx-auto mb-6">
              Thank you, <span className="font-semibold text-gray-900">{form.firstName}</span>. 
              We have received your consultation request for{" "}
              <span className="font-semibold text-[#006D5B]">{form.service}</span> on{" "}
              <span className="font-semibold text-gray-900">{form.date}</span> at{" "}
              <span className="font-semibold text-gray-900">{form.time}</span>.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 max-w-md mx-auto mb-8 text-left text-sm text-gray-600 space-y-1.5">
              <p className="font-semibold text-gray-900">What to expect:</p>
              <p>• We will review your project details and confirm your calendar invite.</p>
              <p>• Meeting link will be delivered to <span className="font-medium text-gray-900">{form.email}</span>.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => {
                  setForm(empty);
                  setStatus("idle");
                }}
                className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
              >
                Schedule Another
              </button>
              <Link
                href="/"
                className="w-full sm:w-auto px-6 py-3 bg-[#006D5B] text-white font-medium rounded-xl hover:bg-[#005a4a] transition-colors"
              >
                Back to Homepage
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-10 bg-white p-6 sm:p-10 rounded-2xl border border-gray-200 shadow-sm">
            {/* Error banner */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-start gap-2">
                <span className="font-bold">⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Personal Information */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-3">
                1. Personal Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    required
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="John@gmail.com"
                    required
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Phone Number</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+234 707 743 5983"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Company / Organization Name</label>
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="e.g. SoluTech Enterprises"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Service Details */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-3">
                2. Service Selection
              </h2>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  Service Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferred Schedule */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-3">
                3. Preferred Schedule
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">
                    Preferred Time <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select a time
                    </option>
                    {times.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">Project Details or Requirements</label>
              <textarea
                name="info"
                value={form.info}
                onChange={handleChange}
                placeholder="Tell us more about your project goals, timelines, or specific requirements..."
                rows={5}
                className={inputClass}
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="flex-1 bg-[#006D5B] text-white py-3.5 px-6 rounded-xl text-base font-semibold hover:bg-[#005a4a] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {status === "submitting" ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Scheduling Consultation...
                  </>
                ) : (
                  "Schedule Consultation →"
                )}
              </button>
              <button
                type="button"
                onClick={() => setForm(empty)}
                className="sm:w-auto px-8 py-3.5 border border-gray-300 text-gray-700 rounded-xl text-base font-medium hover:bg-gray-50 transition-colors"
              >
                Clear Form
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
