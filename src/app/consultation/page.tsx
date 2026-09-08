"use client";

import { useState } from "react";

const services = ["Website Development", "UI/UX Design", "Skills Training", "Digital Consulting"];

const times = [
  "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM",
  "3:00 PM", "4:00 PM", "5:00 PM",
];

const inputClass =
  "w-full border border-gray-200 rounded-lg px-4 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#9967CC] bg-white transition-colors";

const empty = {
  firstName: "", lastName: "", email: "", phone: "",
  company: "", service: "", date: "", time: "", info: "",
};

export default function ConsultationPage() {
  const [form, setForm] = useState(empty);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // submission logic goes here
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200 py-5 text-center">
        <h1 className="text-xl font-bold text-gray-900">Consultation Form</h1>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <form onSubmit={handleSubmit} className="flex flex-col gap-10">

          {/* Personal Information */}
          <div className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">First Name</label>
                <input name="firstName" value={form.firstName} onChange={handleChange}
                  placeholder="John" className={inputClass} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Last Name</label>
                <input name="lastName" value={form.lastName} onChange={handleChange}
                  placeholder="Doe" className={inputClass} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange}
                  placeholder="John@gmail.com" className={inputClass} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <input name="phone" value={form.phone} onChange={handleChange}
                  placeholder="+234 707 743 5983" className={inputClass} />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">Company Name</label>
              <input name="company" value={form.company} onChange={handleChange}
                placeholder="SoluTech Organisation" className={inputClass} />
            </div>
          </div>

          {/* Service Details */}
          <div className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-gray-900">Service Details</h2>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">Service Type</label>
              <select name="service" value={form.service} onChange={handleChange}
                className={inputClass}>
                <option value="" disabled>Select a service</option>
                {services.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Preferred Schedule */}
          <div className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-gray-900">Preferred Schedule</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Preferred Date</label>
                <input name="date" type="date" value={form.date} onChange={handleChange}
                  placeholder="mm/dd/yyy" className={inputClass} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Preferred Time</label>
                <select name="time" value={form.time} onChange={handleChange}
                  className={inputClass}>
                  <option value="" disabled>Select a time</option>
                  {times.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Additional Information</label>
            <textarea name="info" value={form.info} onChange={handleChange}
              placeholder="Tell us more about your project or any specific requirement...."
              rows={6} className={inputClass} />
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              className="flex-1 bg-[#006D5B] text-white py-3 px-6 rounded-xl text-base font-medium hover:bg-[#005a4a] transition-colors"
            >
              Schedule Consultation
            </button>
            <button
              type="button"
              onClick={() => setForm(empty)}
              className="sm:w-auto px-8 py-3 border border-gray-300 text-gray-800 rounded-xl text-base font-medium hover:bg-gray-100 transition-colors"
            >
              Clear Form
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
