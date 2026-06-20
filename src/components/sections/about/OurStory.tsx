import Image from "next/image";

export default function OurStory() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-start">
        {/* Text */}
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="flex flex-col gap-4 text-base text-gray-600 leading-relaxed">
            <p>
              Founded in 2025, SoluTech was born from a simple vision: to bridge the gap
              between innovative technology and the businesses and individuals who need it most.
            </p>
            <p>
              What started as a small web development studio has grown into a comprehensive
              technology hub, serving hundreds of clients and training thousands of students
              in cutting-edge technologies.
            </p>
            <p>
              In line with our commitment to innovation and community impact, SoluTech proudly
              partners with{" "}
              <span className="text-[#006D5B] font-medium">
                Elisha Development and Humanitarian Foundation
              </span>{" "}
              to support initiatives focused on digital empowerment, youth development,
              education, and humanitarian outreach.
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-1/2 aspect-[4/3] rounded-lg overflow-hidden shrink-0">
          <Image
            src="/images/about-story.jpg"
            alt="Our Story"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
