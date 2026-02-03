export default function FulfillingLife() {
  return (
    <section
      className="
        w-full
        bg-[var(--color-sand)]
      "
    >
      <div
        className="
          max-w-[1600px] mx-auto
          flex flex-col md:flex-row
          items-stretch
        "
      >
        {/* IMAGE – TOP on mobile, RIGHT on desktop */}
        <div className="w-full md:w-1/2 order-1 md:order-2">
          <img
            src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1400"
            alt="Books, flowers and calm workspace"
            className="
              w-full h-full
              object-cover
              min-h-[260px]
              md:min-h-[100%]
            "
          />
        </div>

        {/* TEXT – BELOW image on mobile, LEFT on desktop */}
        <div
          className="
            w-full md:w-1/2
            order-2 md:order-1
            flex flex-col justify-center
            px-6 sm:px-10 md:px-16 lg:px-24
            py-16 md:py-24
            gap-[clamp(16px,2vw,32px)]
          "
        >
          <h2
            className="
              text-[clamp(32px,4vw,56px)]
              leading-[1.15]
              font-semibold
              tracking-tight
              text-[var(--color-primary)]
            "
          >
            Live a fulfilling life.
          </h2>

          <p
            className="
              text-[clamp(16px,1.3vw,20px)]
              text-[var(--color-primary)]/80
              leading-relaxed
              max-w-lg
            "
          >
            Life can be challenging—especially when you're trying to balance your
            personal and professional life.
          </p>

          <p
            className="
              text-[clamp(16px,1.3vw,20px)]
              text-[var(--color-primary)]/80
              leading-relaxed
              max-w-lg
            "
          >
            It's easy to feel like you're alone in facing these challenges, but I
            want you to know that I'm here to help.
          </p>

          <div className="pt-10 border-t border-[var(--color-primary)]/20">
            <a
              href="#"
              className="
                inline-flex items-center
                text-[13px]
                font-extrabold
                uppercase
                tracking-[0.22em]
                text-[var(--color-primary)]
                transition-opacity duration-300
                hover:opacity-60
              "
            >
              GET IN TOUCH →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
