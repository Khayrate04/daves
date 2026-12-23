import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const OFFER_LINK = 'https://giftclick.org/aff_c?offer_id=4521&aff_id=182131';

const PROGRAM_STEPS = [
  {
    step: 1,
    title: 'Get Started',
    description: 'Click the button below to begin your review journey'
  },
  {
    step: 2,
    title: 'Share Your Details',
    description: 'Provide your email and basic information'
  },
  {
    step: 3,
    title: 'Complete 3-5 Deals',
    description: 'Complete recommended deals tailored for you'
  },
  {
    step: 4,
    title: 'Claim Your Reward',
    description: "Receive your Dave's Hot Chicken reward instantly"
  }
];

const FAQS = [
  {
    question: "How does the Dave's Hot Chicken Review Program work?",
    answer:
      "Click Start Now, enter your email and basic information, and complete 3–5 recommended deals tailored to you. Once verified, your Dave's Hot Chicken reward is issued immediately."
  },
  {
    question: "How quickly will I receive my Dave's Hot Chicken reward?",
    answer:
      "Most participants finish their recommended deals within 15–20 minutes. As soon as your completions are verified, your digital Dave's Hot Chicken reward is delivered right away."
  },
  {
    question: "Where can I use my Dave's Hot Chicken reward?",
    answer:
      "Your reward can be redeemed on tenders, sliders, crinkle fries, mac & cheese, and shakes at participating Dave's Hot Chicken locations or online when ordering pickup and delivery."
  },
  {
    question: 'Why do I need to complete 3-5 deals?',
    answer:
      "Partner sponsorships fund the Dave's Hot Chicken rewards distributed through the program. Completing 3–5 deals unlocks the full reward value at no program membership fee."
  },
  {
    question: 'Who is eligible to participate?',
    answer:
      "You must be 18 years or older, reside in an eligible region, and provide valid contact details so your Dave's Hot Chicken reward can be delivered without delay."
  }
];

function DavesFlameMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.6 2.5C12.8 5.9 10.6 7.8 9.2 9.4C7.4 11.4 6.5 13.1 6.5 15.1C6.5 18.4 9.1 21 12.2 21C15.5 21 18 18.3 18 14.9C18 12.1 16.4 9.8 14.9 8.2C15 10 14.1 11.2 13.1 11.7C13.7 8.4 14.2 5.3 12.6 2.5Z"
        fill="#FBBF24"
      />
      <path
        d="M12.1 11.8C11 13.1 10 14.2 10 15.8C10 17.3 11.1 18.5 12.3 18.5C13.7 18.5 14.7 17.3 14.7 15.7C14.7 14.3 13.5 13.1 12.1 11.8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-[#fdf9f5] text-zinc-900 flex flex-col font-sans selection:bg-[#d9232e] selection:text-white">
      <main className="max-w-xl mx-auto w-full px-4 sm:px-6 pt-8 pb-14 flex-1 space-y-10">
        {/* Compact Dave's Hot Chicken Brand Mark */}
        <div className="flex items-center justify-center gap-2.5">
          <span className="w-10 h-10 rounded-xl bg-[#d9232e] flex items-center justify-center shadow-[0_3px_10px_rgba(217,35,46,0.28)]">
            <DavesFlameMark className="w-6 h-6" />
          </span>
          <span className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-zinc-900 uppercase leading-none">
            Dave&apos;s <span className="text-[#d9232e]">Hot Chicken</span>
          </span>
        </div>

        {/* Get a $100 Gift Card — 4 Steps */}
        <section aria-labelledby="gift-card-heading" className="space-y-4">
          <div className="text-center">
            <h1
              id="gift-card-heading"
              className="font-display text-4xl sm:text-5xl font-extrabold text-zinc-900 tracking-tight leading-[1.02]"
            >
              Get a $100
              <span className="block text-[#d9232e]">Gift Card</span>
            </h1>
          </div>

          <ol className="space-y-3">
            {PROGRAM_STEPS.map((item) => (
              <li
                key={item.step}
                className="bg-white border border-[#eadfd3] rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-[0_2px_10px_rgba(24,24,27,0.04)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#d9232e] text-white font-mono font-bold text-base flex items-center justify-center shrink-0 tabular-nums">
                  {item.step}
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-zinc-900 leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600 mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="pt-2">
            <a
              href={OFFER_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-xl font-bold text-base tracking-wide text-white bg-[#d9232e] hover:bg-[#b81b25] shadow-[0_8px_24px_rgba(217,35,46,0.28)] flex items-center justify-center gap-2 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9232e]"
            >
              <span>Start Now</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section aria-labelledby="faq-heading" className="space-y-3">
          <h2
            id="faq-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight text-center"
          >
            Frequently Asked Questions
          </h2>

          <div className="space-y-2.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-[#eadfd3] rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(24,24,27,0.03)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#fbf3ec] transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#d9232e]"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-zinc-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#d9232e] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-zinc-600 leading-relaxed border-t border-[#f0e7dc]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="mt-auto py-6 px-4 text-center text-xs text-zinc-500 font-mono border-t border-[#eadfd3]">
        Dave&apos;s Hot Chicken Review Program &copy; 2026. Independent Consumer Rewards Promotion.
      </footer>
    </div>
  );
}
