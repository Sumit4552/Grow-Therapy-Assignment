"use client";

import { useState } from "react";

function BackgroundItem({ title, content }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="border-b border-[var(--color-primary)]/20 py-6">
            {/* Header */}
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between text-left group"
            >
                <h3 className="text-2xl md:text-3xl font-medium text-[var(--color-primary)]">
                    {title}
                </h3>

                <span
                    className={`
            text-3xl font-light transition-transform duration-300
            ${open ? "rotate-45" : ""}
          `}
                >
                    +
                </span>
            </button>

            {/* Content */}
            <div
                className={`
          grid transition-all duration-500 ease-in-out
          ${open ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0"}
        `}
            >
                <div className="overflow-hidden">
                    <p className="text-lg leading-relaxed text-[var(--color-primary)]/70 max-w-3xl">
                        {content}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function BackgroundSection() {
    return (
        <section className="bg-[var(--color-sand)] py-24 px-6 md:px-16">
            <div className="max-w-4xl mx-auto">
                {/* Heading */}
                <h2 className="text-5xl md:text-6xl font-medium text-center text-[var(--color-primary)] mb-16">
                    My Professional Background
                </h2>

                {/* Accordion */}
                <div className="border-t border-[var(--color-primary)]/20">
                    <BackgroundItem
                        title="Education"
                        content="Doctorate-level clinical training focused on evidence-based therapeutic approaches, emotional regulation, and long-term personal growth."
                    />

                    <BackgroundItem
                        title="Licensure"
                        content="Fully licensed mental health professional, adhering to ethical standards and continuing education requirements."
                    />

                    <BackgroundItem
                        title="Certifications"
                        content="Ongoing professional development through certifications in trauma-informed care, mindfulness-based therapy, and relational psychology."
                    />
                </div>
            </div>
        </section>
    );
}
