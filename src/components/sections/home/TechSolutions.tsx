import Image from "next/image";

const items = [
  "Web Application Development",
  "UI/UX Designs",
  "Technical Training",
  "IT Consulting",
];

export default function TechSolutions() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="relative w-full md:w-1/2 aspect-[4/3] rounded-lg overflow-hidden shrink-0">
          <Image
            src="/images/tech-solutions.png"
            alt="Complete Technology Solutions"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Text */}
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Complete Technology Solutions
          </h2>
          <p className="text-base text-gray-500 leading-relaxed mb-8">
            From concept to deployment, we provide end-end technology services
            that drive real business results.
          </p>
          <ul className="flex flex-col gap-4">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-3 text-base text-gray-700">
                <svg
                  className="shrink-0"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9967CC"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
