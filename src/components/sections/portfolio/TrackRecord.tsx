const stats = [
  { value: "10+", label: "Projects Completed" },
  { value: "20+", label: "Happy Clients" },
  { value: "98%", label: "Success Rate" },
];

export default function TrackRecord() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-14">
          Our Track Record
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-5xl font-extrabold text-gray-900">{s.value}</p>
              <p className="text-xl font-bold text-gray-900 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
