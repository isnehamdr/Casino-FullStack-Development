import React, { useState } from "react";

const FAQSection = () => {
  const [activeIndices, setActiveIndices] = useState([]);

  const toggleAccordion = (index) => {
    setActiveIndices((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "What casino games are available at Napoleons?",
      answer:
        "Napoleons Casinos offer a variety of classic casino games, including American Roulette, Blackjack, Three Card Poker, Electronic Roulette, and much more!*\n\n*Gaming facilities vary within branch.",
    },
    {
      question: "Are there age restrictions for entry?",
      answer:
        "Yes, only individuals aged 18 and above are allowed. If you appear to be under 25, a valid photo ID is required.",
    },
    {
      question: "Are there vegetarian and vegan options on the menu?",
      answer:
        "Yes, Napoleons Casino caters to a diverse range of dietary preferences, including options for vegetarian and vegan dining.",
    },
    {
      question: "Are there any special offers for dining at the restaurant?",
      answer:
        "Yes, Napoleons offers special dining deals! Our Dine in Style package includes an arrival drink, a 3-course dinner, and a bet* for the gaming floor. Members can also enjoy a free birthday meal with this package!\n\n*Terms and conditions apply.",
    },
    {
      question: "How can I become a member of Napoleons Casino?",
      answer:
        "Membership is free and easy to sign up for at your nearest branch - just bring a valid form of ID. As a member, you'll enjoy exclusive offers, including dining perks and special promotions.",
    },
    {
      question: "Can I enjoy late-night dining at Napoleons Casino?",
      answer:
        "Yes, Napoleons is known for late-night dining, with a menu available until the small hours. This includes a variety of dishes, from famous burgers to classic fish and chips.",
    },
  ];

  // Arrow icon component (gold, rotates when open)
  const ArrowIcon = ({ isOpen }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 30 30"
      width="28"
      height="28"
      className={`transition-transform duration-300 ${
        isOpen ? "rotate-180" : ""
      }`}
    >
      <path
        className="fill-[#CCAB8A] stroke-[#CCAB8A]"
        strokeMiterlimit="10"
        d="M23.6 14.2c-.8-.7-1.5-1.4-2.3-2.1-.7-.6-1.4-1.3-2.1-1.9-.4-.3-.4-.7-.2-1 .2-.3.7-.4 1-.1.5.4 1 .9 1.5 1.3 1.5 1.3 2.9 2.7 4.4 4 .1.1.2.2.3.4.1.4 0 .6-.3.9-.6.5-1.2 1.1-1.7 1.6-1.3 1.2-2.6 2.4-4 3.6-.2.1-.4.2-.8.1-.6-.2-.7-.8-.2-1.2.6-.5 1.2-1.1 1.8-1.6.9-.8 1.7-1.6 2.6-2.3 0 0 .1 0 .1-.1-.1-.1-.2 0-.2 0H5.2c-.2 0-.4 0-.6-.2-.2-.2-.3-.5-.2-.8.1-.3.4-.5.7-.5h18.3c.1-.1.1-.1.2-.1z"
      />
    </svg>
  );

  return (
    <section className="relative w-full px-5 sm:px-8 md:px-16 py-12 md:py-20 overflow-hidden">
      {/* --- CASINO BACKGROUND IMAGE (suitable, elegant) --- */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1606167668584-78701c57f13d?q=80&w=2070&auto=format&fit=crop')",
        }}
      ></div>

      {/* Dark overlay for readability + premium casino vibe */}
      <div className="absolute inset-0 bg-black/70 md:bg-black/60 lg:bg-black/50 backdrop-blur-[1px]"></div>

      {/* subtle gold gradient edge (optional elegance) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A08]/80 via-transparent to-[#CCAB8A]/5 pointer-events-none"></div>

      {/* Content container */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Title with casino-style gold accent */}
        <div className="text-center mb-8 md:mb-12">
          <h3
            className="text-[#C0392B] font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              textShadow: "0 2px 5px rgba(0,0,0,0.3)",
              marginTop: 0,
              marginBottom: 0,
            }}
          >
            Frequently Asked Questions
          </h3>
          <div className="w-20 h-1 bg-[#CCAB8A] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* FAQ Accordion Container - glassmorphism / dark card style */}
        <div className="bg-[#0F0E0C]/80 backdrop-blur-sm rounded-2xl md:rounded-3xl shadow-2xl border border-[#CCAB8A]/20 p-4 md:p-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border-b border-white/10 transition-all duration-200 ${
                activeIndices.includes(index) ? "bg-[#1E1C18]/40" : ""
              } rounded-lg`}
            >
              {/* Question button */}
              <div
                className="cursor-pointer flex justify-between items-center gap-3 py-5 sm:py-6 px-2 sm:px-4 hover:bg-white/5 transition-colors rounded-lg"
                onClick={() => toggleAccordion(index)}
              >
                <h5
                  className="text-white sm:text-lg md:text-xl font-medium tracking-wide pr-4"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {faq.question}
                </h5>
                <span className="flex-shrink-0">
                  <ArrowIcon isOpen={activeIndices.includes(index)} />
                </span>
              </div>

              {/* Answer panel with smooth animation */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  activeIndices.includes(index)
                    ? "max-h-[500px] opacity-100 mb-5"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="text-gray-300 text-sm sm:text-base leading-relaxed px-2 sm:px-4 pb-4 border-l-2 border-[#CCAB8A]/40 ml-2 sm:ml-4">
                  {faq.answer.split("\n").map((line, i) => (
                    <p key={i} className="mb-2">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Optional: small casino footer note */}
        <div className="text-center text-white/40 text-xs mt-8">
          <span>🎲 18+ | Play responsibly | Terms apply</span>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;