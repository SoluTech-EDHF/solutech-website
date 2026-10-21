"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

const reasons = [
  "Web Development",
  "Skills Training",
  "UI/UX Design",
  "Digital Consulting",
  "Other",
];

const whyUs = [
  "Experienced team with 10+ years in the industry",
  "Customized solutions tailored to your needs",
  "Competitive pricing with no hidden fees",
  "Ongoing support and maintenance",
  "98% client satisfaction rate",
];

const inputClass =
  "w-full border border-gray-200 rounded-lg px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#9967CC] transition-colors bg-white";

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((currentForm) => ({ ...currentForm, [name]: value }));

    if (name in errors) {
      setErrors((currentErrors) => {
        const nextErrors = { ...currentErrors };
        delete nextErrors[name as keyof typeof form];
        return nextErrors;
      });
    }
  };

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof typeof form, string>> = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9()+\-\s]{7,}$/;

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (form.phone.trim() && !phonePattern.test(form.phone.trim())) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    if (!form.service) {
      nextErrors.service = "Please select a service.";
    }

    if (!form.subject.trim()) {
      nextErrors.subject = "Subject is required.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Message is required.";
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setFeedback("Please fix the highlighted fields and try again.");
      return;
    }

    setStatus("sending");
    setFeedback("");
    setErrors({});

    try {
      const response = await fetch(
        "https://formsubmit.co/f870a4c4feebc805f6603b4ae1cfced2",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: new FormData(formElement),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      setFeedback("Thanks. Your message has been received, and we'll get back to you within 24 hours.");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        service: "",
        subject: "",
        message: "",
      });
      formElement.reset();
    } catch {
      setStatus("error");
      setFeedback("We couldn't send your message right now. Please try again or email solutech547@gmail.com directly.");
    }
  };

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
        {/* Form */}
        <div className="w-full md:w-3/5">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Send Us a Message
          </h2>
          <p className="text-base text-gray-500 mb-8">
            Fill out the form below and we&apos;ll get back to you within 24
            hours.
          </p>

          <form
            action="https://formsubmit.co/f870a4c4feebc805f6603b4ae1cfced2"
            method="POST"
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <input type="hidden" name="_template" value="table" />
            {/* Row 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className={`${inputClass} ${errors.fullName ? "border-red-500 focus:border-red-500" : ""}`}
                />
                {errors.fullName ? (
                  <p className="text-sm text-red-600">{errors.fullName}</p>
                ) : null}
              </div>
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
                  className={`${inputClass} ${errors.email ? "border-red-500 focus:border-red-500" : ""}`}
                />
                {errors.email ? (
                  <p className="text-sm text-red-600">{errors.email}</p>
                ) : null}
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="John@gmail.com"
                  className={`${inputClass} ${errors.phone ? "border-red-500 focus:border-red-500" : ""}`}
                />
                {errors.phone ? (
                  <p className="text-sm text-red-600">{errors.phone}</p>
                ) : null}
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  Service Interested in <span className="text-red-500">*</span>
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className={`${inputClass} ${errors.service ? "border-red-500 focus:border-red-500" : ""}`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {reasons.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {errors.service ? (
                  <p className="text-sm text-red-600">{errors.service}</p>
                ) : null}
              </div>
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">
                Subject <span className="text-red-500">*</span>
              </label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="How can we help you?"
                required
                className={`${inputClass} ${errors.subject ? "border-red-500 focus:border-red-500" : ""}`}
              />
              {errors.subject ? (
                <p className="text-sm text-red-600">{errors.subject}</p>
              ) : null}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your project or training needs..."
                required
                rows={6}
                className={`${inputClass} ${errors.message ? "border-red-500 focus:border-red-500" : ""}`}
              />
              {errors.message ? (
                <p className="text-sm text-red-600">{errors.message}</p>
              ) : null}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="self-start inline-flex items-center gap-2 bg-[#006D5B] text-white px-6 py-3 rounded-xl text-base font-medium hover:bg-[#005a4a] transition-colors"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>

            {feedback ? (
              <p
                aria-live="polite"
                className={`rounded-lg px-4 py-3 text-sm font-medium ${
                  status === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {feedback}
              </p>
            ) : null}
          </form>
        </div>

        {/* Why Choose SoluTech */}
        <div className="w-full md:w-2/5">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Why Choose SoluTech?
          </h3>
          <ul className="flex flex-col gap-4">
            {whyUs.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-base text-gray-700"
              >
                <span className="text-gray-500 mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
