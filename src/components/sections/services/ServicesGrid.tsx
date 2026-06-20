const CheckIcon = () => (
  <svg className="shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9967CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const services = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9967CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: "Website Development",
    description: "Custom websites and web applications built with modern technologies like React, Node.js, and cloud platforms",
    items: [
      "Responsive Web Design",
      "E-commerce Solutions",
      "Content Management Systems",
      "Progressive Web Apps",
      "API Development & Integration",
    ],
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9967CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    title: "Skills Training",
    description: "Comprehensive training programs designed to upskill your team in the latest technologies and best practices.",
    items: [
      "Web Development Bootcamps",
      "Programming Languages (Python, JavaScript, etc.)",
      "UI/UX Design Fundamentals",
    ],
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9967CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
    title: "UI/UX Design",
    description: "Beautiful, intuitive designs that put your users first and drive engagement.",
    items: [
      "User Research & Testing",
      "Wireframing & Prototyping",
      "Visual Design",
      "Design Systems",
      "Accessibility Compliance",
    ],
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9967CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    title: "Digital Consulting",
    description: "Strategic guidance to help you navigate digital transformation and technology decisions.",
    items: [
      "Project Management",
      "Process Optimization",
      "Technology Stack Selection",
      "Digital Transformation",
      "Technology Strategy",
    ],
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {services.map((s) => (
          <div key={s.title} className="flex flex-col gap-5">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              {s.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900">{s.title}</h3>
            <p className="text-base text-gray-500 leading-relaxed">{s.description}</p>
            <ul className="flex flex-col gap-3">
              {s.items.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base text-gray-700">
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
