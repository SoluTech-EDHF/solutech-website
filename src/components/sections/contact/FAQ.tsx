const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We offer website development, skills training programs, cloud solutions, UI/UX design, and digital consulting services.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on scope and complexity. A typical website project takes 4–8 weeks, while larger applications may take 3–6 months. We'll provide a detailed timeline during the discovery phase.",
  },
  {
    question: "Do you offer training for corporate teams?",
    answer:
      "Yes! We offer customized corporate training programs that can be delivered on-site. Our programs are tailored to your team's specific needs and skill levels.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "Pricing depends on project scope, complexity, and requirements. We offer competitive rates and flexible payment options. Contact us for a free consultation and custom quote.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-gray-500">
            Quick answers to common questions about our services
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="border border-gray-200 rounded-xl p-6"
            >
              <p className="text-base font-bold text-gray-900 mb-3">{faq.question}</p>
              <p className="text-base text-gray-500 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
