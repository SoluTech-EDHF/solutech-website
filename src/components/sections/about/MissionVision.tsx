const items = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9967CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: "Our Mission",
    description:
      "To empower individuals and build project through innovative technology solutions and comprehensive training programs that drive real-world success and sustainable growth.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9967CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: "Our Vission",
    description:
      "To be the leading technology partner and training provider, recognized for excellence, innovation, and our commitment to creating positive impact in the digital world.",
  },
];

export default function MissionVision() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
        {items.map((item) => (
          <div key={item.title} className="bg-gray-50 rounded-xl p-8 flex flex-col gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
              {item.icon}
            </div>
            <h3 className="text-base font-bold text-gray-900">{item.title}</h3>
            <p className="text-base text-gray-500 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
