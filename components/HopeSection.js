export default function HopeSection() {
  return (
    <section className="w-full bg-[var(--color-accent)]">
      <div
        className="
          max-w-[1600px] mx-auto
          flex flex-col md:flex-row
          items-stretch
        "
      >
        {/* IMAGE */}
        <div className="w-full md:w-1/2 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&q=80&w=1400"
            alt="Calm, grounded therapy space"
            className="
              w-full h-full
              object-cover
              min-h-[320px]
              md:min-h-[760px]
              transition-transform duration-[1800ms] ease-out
              md:hover:scale-[1.03]
            "
          />
        </div>

        {/* CONTENT */}
        <div
          className="
            w-full md:w-1/2
            flex flex-col justify-center
            px-6 sm:px-10 md:px-16 lg:px-24
            py-20 md:py-28
            gap-[clamp(20px,3vw,40px)]
          "
        >
          <h2
            className="
              text-[clamp(2.3rem,4.2vw,4.2rem)]
              font-semibold
              leading-[1.12]
              tracking-tight
              text-[var(--color-primary)]
            "
          >
            A space to slow down and reconnect.
          </h2>

          <p
            className="
              text-[clamp(1rem,1.25vw,1.25rem)]
              text-[var(--color-primary)]/80
              leading-relaxed
              max-w-xl
            "
          >
            Success shouldn't feel this exhausting. I help high-achievers navigate the gap between their professional performance and their internal peace. Together, we move your system from "survival mode" back to a state of safety.
          </p>

          <ul
            className="
              list-disc pl-5
              space-y-4
              text-[clamp(1rem,1.15vw,1.2rem)]
              text-[var(--color-primary)]/75
              max-w-xl
            "
          >
            <li>Persistent anxiety or overthinking</li>
            <li>Trouble sleeping or relaxing your body</li>
            <li>Feeling emotionally on edge or disconnected</li>
            <li>Burnout from long-term pressure or stress</li>
          </ul>

          {/* CTA */}
          <div className="pt-12 mt-6 border-t border-[var(--color-primary)]/20">
            <a
              href="#"
              className="
                group inline-flex items-center
                text-[13px] font-extrabold uppercase
                tracking-[0.22em]
                text-[var(--color-primary)]
                transition-all duration-500 ease-out
                hover:opacity-70
              "
            >
              <span className="relative">
                Work with me
                <span
                  className="
                    absolute left-0 -bottom-1
                    h-[1px] w-full
                    bg-[var(--color-primary)]
                    scale-x-0
                    origin-left
                    transition-transform duration-500 ease-out
                    group-hover:scale-x-100
                  "
                />
              </span>

              <span className="ml-3 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
