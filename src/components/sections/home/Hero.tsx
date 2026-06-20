import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[520px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/hero-bg.jpg"
        alt="Hero background"
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white py-24">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mb-4">
          BUILD YOUR DIGITAL FUTURE WITH SOLUTECH
        </h1>
        <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto mb-8 leading-relaxed">
          We deliver innovative technology solutions world-class training programs
          to help businesses and individuals thrive in the digital age.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-xl text-base font-medium hover:bg-gray-100 transition-colors"
          >
            Our services <span aria-hidden>→</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-black text-white border border-white px-6 py-3 rounded-xl text-base font-medium hover:bg-gray-900 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
