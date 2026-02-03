export default function BioSection() {
  return (
    <section className="w-full bg-[var(--color-sand)]">
      <div
        className="
          max-w-[1600px] mx-auto
          flex flex-col-reverse md:flex-row
          items-center
          gap-[clamp(32px,7vw,160px)]
          px-6 sm:px-10 md:px-16
          py-32
        "
      >
        {/* TEXT SIDE */}
        <div
          className="
            w-full md:w-1/2
            flex flex-col
            items-center md:items-start
            text-center md:text-left
            gap-[clamp(16px,2vw,28px)]
          "
        >
          <h2
            className="
              text-[clamp(2.4rem,4.8vw,4.5rem)]
              font-semibold
              tracking-tight
              text-[var(--color-primary)]
              leading-[1.1]
            "
          >
            Hi, Dr. Maya Reynolds, PsyD.
          </h2>

          <p
            className="
              text-[clamp(1rem,1.2vw,1.25rem)]
              text-[var(--color-primary)]/80
              leading-relaxed
              max-w-xl
            "
          >
            "My approach is warm yet structured, designed for thoughtful individuals who feel stuck in overthinking. We combine clinical depth with practical tools to help you reconnect with yourself and your life."
          </p>

          <div className="pt-10">
            <a
              href="#"
              className="
                inline-flex items-center justify-center
                px-10 py-4
                border border-[var(--color-primary)]
                text-[13px] font-extrabold uppercase
                tracking-[0.22em]
                text-[var(--color-primary)]
                transition-all duration-500 ease-out
                hover:bg-black hover:text-white
              "
            >
              LET’S CHAT →
            </a>
          </div>
        </div>

        {/* IMAGE SIDE */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <div className="relative">
            {/* MAIN ARCH IMAGE */}
            <div
              className="
                relative
                w-[260px] sm:w-[320px] md:w-[420px] lg:w-[520px]
                aspect-[4/5]
                rounded-t-[100vw]
                overflow-hidden
                bg-[var(--color-secondary)]
                shadow-xl
              "
            >
              <img
                src="/images/maya-renold.png"
                alt="Therapist holding flowers"
                className="
                  w-full h-full object-cover
                  transition-transform duration-[1600ms] ease-out
                  hover:scale-[1.04]
                "
              />
            </div>

            {/* CIRCLE ACCENT IMAGE (NO BORDER) */}
            <div
              className="
                absolute
                -bottom-10
                -right-8
                w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52
                rounded-full
                overflow-hidden
                shadow-lg
              "
            >
              <img
                src="https://i.pinimg.com/1200x/7a/e2/86/7ae2867b14e99f28e39d787a17953aa9.jpg"
                alt="Lilac flowers close up"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
