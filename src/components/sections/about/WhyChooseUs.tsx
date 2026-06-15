const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "20+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#006D5B] py-20 px-6 text-white text-center">
      <div className="max-w-3xl mx-auto mb-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">Why Choose SoluTech?</h2>
        <p className="text-base text-white/80 leading-relaxed">
          We combine technical expertise, industry experience, and a genuine commitment to
          your success to deliver exceptional results.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-4xl font-extrabold mb-1">{s.value}</p>
            <p className="text-base text-white/80 font-medium">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
