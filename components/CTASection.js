export default function CTASection() {
  return (
    <section
      className="
        w-full
        bg-[#7A8F86]
        py-32
        px-6 sm:px-10
      "
    >
      <div
        className="
          max-w-5xl mx-auto
          flex flex-col
          items-center text-center
          gap-[clamp(20px,3vw,40px)]
        "
      >
        {/* Heading */}
        <h2
          className="
            text-[clamp(2.4rem,4.5vw,4.2rem)]
            font-semibold
            tracking-tight
            text-[#F7F4EF]
          "
        >
          Get started today.
        </h2>

        {/* Subtext */}
        <p
          className="
            text-[clamp(1rem,1.3vw,1.3rem)]
            text-[#F7F4EF]/85
            leading-relaxed
            max-w-3xl
          "
        >
          If you’re ready to take the first step toward a calmer, more grounded
          life, therapy can become a space to slow down, reconnect, and begin
          feeling more like yourself again.
        </p>

        {/* CTA Button */}
        <a
          href="#"
          className="
            group inline-flex items-center justify-center
            px-12 py-5
            border border-[#F7F4EF]
            text-[13px]
            font-extrabold uppercase
            tracking-[0.25em]
            text-[#F7F4EF]
            bg-transparent

            transition-all duration-500 ease-out

            hover:bg-[#F7F4EF]
            hover:text-[#2E3B32]
            hover:px-14
          "
        >
          Get in touch
          <span className="ml-3 transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
