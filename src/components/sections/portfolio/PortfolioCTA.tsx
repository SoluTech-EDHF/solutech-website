import Link from "next/link";

export default function PortfolioCTA() {
  return (
    <section className="bg-[#006D5B] py-20 px-6 text-white text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-base text-white/80 leading-relaxed mb-10">
          Let&apos;s create something amazing together. Get in touch with us today to
          discuss your ideas.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white text-[#006D5B] px-6 py-3 rounded-xl text-base font-medium hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center border border-white text-white px-6 py-3 rounded-xl text-base font-medium hover:bg-white/10 transition-colors"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
