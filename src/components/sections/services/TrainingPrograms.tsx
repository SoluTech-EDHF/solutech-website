import Link from "next/link";
import Image from "next/image";

const CheckIcon = () => (
  <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9967CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const programs = [
  {
    title: "Hands-On Learning",
    description: "Practical projects and real-world scenarios",
  },
  {
    title: "Expert Instructors",
    description: "Learn from professionals with years of industry experience",
  },
  {
    title: "Flexible Schedules",
    description: "On-site, remote, and hybrid training options available",
  },
];

export default function TrainingPrograms() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-14">
        {/* Text */}
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Professional Training Programs
          </h2>
          <p className="text-base text-gray-500 leading-relaxed mb-8">
            Our training programs are designed by industry experts and tailored to meet
            the needs of modern businesses. We offer both corporate training and
            individual courses.
          </p>
          <ul className="flex flex-col gap-6 mb-8">
            {programs.map((p) => (
              <li key={p.title} className="flex items-start gap-3">
                <CheckIcon />
                <div>
                  <p className="text-base font-bold text-gray-900">{p.title}</p>
                  <p className="text-base text-gray-500">{p.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-[#006D5B] font-medium text-base hover:underline"
          >
            Inquire About Training <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="relative w-full md:w-2/5 aspect-[4/5] rounded-lg overflow-hidden shrink-0">
          <Image
            src="/images/training-programs.jpg"
            alt="Professional Training Programs"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
