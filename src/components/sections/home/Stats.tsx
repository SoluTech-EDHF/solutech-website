const stats = [
  { value: "10+", label: "Projects Completed" },
  { value: "20+", label: "Happy Clients" },
  { value: "98%", label: "Success Rate" },
];

export default function Stats() {
  return (
    <section className="bg-[#EBEBEB] py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 text-center sm:text-left">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-4xl font-extrabold text-[#006D5B] mb-1">{s.value}</p>
            <p className="text-base text-gray-600">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
