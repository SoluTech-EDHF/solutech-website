import Image from "next/image";

const projects = [
  {
    category: "Web Development",
    title: "Elisha Global Services Logistics",
    description:
      "A platform that believes in getting what you need should be fast, simple, and stress-free. Founded with a mission to make everyday life easier, we connect people with the products, services, and essentials they rely on delivered straight to their door with speed and care.",
    tags: ["Frontend", "UI/UX", "Backend"],
    image: "/images/portfolio/logistics.jpg",
  },
  {
    category: "On-Site",
    title: "Training Platform",
    description:
      "Comprehensive training programs designed to upskill your individuals in the latest technologies and best practices.",
    tags: ["Frontend", "UI/UX", "Backend"],
    image: "/images/portfolio/training-platform.png",
  },
];

export default function ProjectsGrid() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border border-gray-200 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="relative w-full aspect-[16/9]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="p-6 flex flex-col gap-3 flex-1">
              <span className="text-base font-semibold text-[#006D5B]">
                {project.category}
              </span>
              <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
              <p className="text-base text-gray-500 leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600 bg-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
