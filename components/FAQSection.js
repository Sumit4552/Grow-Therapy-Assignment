"use client";

import { useState } from "react";

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[var(--color-primary)]/30 py-6">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left"
      >
        <span className="flex items-center gap-6">
          <span
            className="
              text-3xl font-light
              transition-transform duration-300
            "
            style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          >
            +
          </span>

          <h3 className="text-[clamp(1.25rem,2vw,2rem)] font-medium">
            {question}
          </h3>
        </span>
      </button>

      <div
        className={`
          grid transition-all duration-500 ease-in-out
          ${open ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}
        `}
      >
        <div className="overflow-hidden pl-12">
          <p className="text-[var(--color-primary)]/75 leading-relaxed max-w-xl">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  return (
    <section className="w-full bg-[var(--color-secondary)]">
      <div
        className="
          max-w-[1600px] mx-auto
          px-6 sm:px-10 md:px-16
          py-32
        "
      >
        <div className="flex flex-col md:flex-row gap-[clamp(32px,6vw,120px)]">
          
          {/* IMAGE */}
          <div className="w-full md:w-1/3 flex justify-center md:justify-start">
            <div
              className="
                w-[160px] sm:w-[200px] md:w-[260px]
                aspect-[3/4]
                rounded-t-[100vw]
                overflow-hidden
              "
            >
              <img
                src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800"
                alt="Dried florals"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* FAQ CONTENT */}
          <div className="w-full md:w-2/3">
            <h2
              className="
                text-[clamp(2.2rem,4vw,4rem)]
                font-semibold
                tracking-tight
                mb-10
              "
            >
              FAQs
            </h2>

            <div className="border-t border-[var(--color-primary)]/30">
              <FAQItem
                question="Do you take insurance?"
                answer="I’m an out-of-network provider. I can provide a monthly superbill that you may submit to your insurance company for potential reimbursement."
              />

              <FAQItem
                question="What are your rates?"
                answer="My standard fee is $175 for a 50-minute individual therapy session. A limited number of sliding-scale spots are available."
              />

              <FAQItem
                question="Do you have any openings?"
                answer="Availability changes periodically. Please reach out directly so we can discuss current openings and next steps."
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
