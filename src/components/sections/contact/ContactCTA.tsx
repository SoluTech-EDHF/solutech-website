import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="bg-[#006D5B] py-20 px-6 text-white text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-base text-white/80 leading-relaxed mb-10">
          Schedule a free consultation with our team to discuss your needs and
          explore how we can help you achieve your goals.
        </p>
        <Link
          href="/consultation"
          className="inline-flex items-center justify-center bg-white text-[#006D5B] px-6 py-3 rounded-xl text-base font-medium hover:bg-gray-100 transition-colors"
        >
          Schedule a Consultation
        </Link>
      </div>
    </section>
  );
}
