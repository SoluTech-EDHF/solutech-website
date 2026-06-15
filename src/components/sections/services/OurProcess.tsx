const steps = [
  { number: "01", title: "Discovery", description: "We learn about your business goals, challenges, and requirements." },
  { number: "02", title: "Planning", description: "We create a detailed roadmap and strategy tailored to your needs." },
  { number: "03", title: "Development", description: "Our team brings your vision to life with agile development practices." },
  { number: "04", title: "Launch", description: "We deploy your solution and ensure everything runs smoothly." },
  { number: "05", title: "Support", description: "We provide ongoing support and maintenance to ensure continued success." },
];

export default function OurProcess() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Our Process</h2>
          <p className="text-base text-gray-500">A proven methodology that delivers results</p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-gray-200 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-8 relative z-10">
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center text-center gap-4">
                {/* Circle */}
                <div className="w-12 h-12 rounded-full bg-[#9967CC] flex items-center justify-center shrink-0">
                  <span className="text-white text-sm font-bold">{step.number}</span>
                </div>
                <div>
                  <p className="text-base font-bold text-gray-900 mb-1">{step.title}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
