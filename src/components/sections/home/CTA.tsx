import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-[#006D5B] py-20 px-6 text-white text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
          Ready To Transform Your Business?
        </h2>
        <p className="text-base text-white/80 leading-relaxed mb-8">
          Let&apos;s discuss how we can help you achieve your technology goals and
          empower your team with the skill they need.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-white text-[#006D5B] px-6 py-3 rounded-xl text-base font-medium hover:bg-gray-100 transition-colors"
        >
          Contact Us Today <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
