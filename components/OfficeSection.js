export default function OfficeSection() {
  return (
    <section className="bg-[var(--color-sand)] py-28 px-6 sm:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* GRID */}
        <div className="flex flex-col md:flex-row items-center gap-20 md:gap-28">

          {/* LEFT : TEXT */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2
              className="
                text-[clamp(2.4rem,4vw,3.5rem)]
                font-bold
                leading-[1.15]
                text-[var(--color-primary)]
                mb-8
                text-4xl
              "
            >
              A Calm Space for Healing
            </h2>

            <p
              className="
                text-[clamp(1rem,1.2vw,1.15rem)]
                leading-relaxed
                text-[var(--color-primary)]/80
                mb-6
                max-w-xl
                mx-auto md:mx-0
              "
            >
              Dr. Maya Reynolds offers in-person therapy from her Santa Monica
              office — a quiet, private space designed to feel calm, grounding,
              and welcoming.
            </p>

            <p
              className="
                text-[clamp(1rem,1.2vw,1.15rem)]
                leading-relaxed
                text-[var(--color-primary)]/80
                max-w-xl
                mx-auto md:mx-0
              "
            >
              With natural light, comfortable seating, and an uncluttered
              environment, many clients share that the space itself helps them
              feel more at ease the moment they arrive.
            </p>

            <div className="mt-10">
              <span
                className="
                  inline-block
                  text-sm
                  uppercase
                  tracking-[0.25em]
                  text-[var(--color-primary)]/70
                "
              >
                Santa Monica, California
              </span>
            </div>
          </div>

          {/* RIGHT : IMAGES */}
          <div className="w-full md:w-1/2 relative flex justify-center">
            {/* Main Image */}
            <div
              className="
                relative
                w-[260px]
                sm:w-[340px]
                md:w-[420px]
                lg:w-[460px]
                h-[360px]
                sm:h-[460px]
                md:h-[560px]
                lg:h-[620px]
                rounded-t-[999px]
                overflow-hidden
                bg-[var(--color-secondary)]
                transition-transform
                duration-700
                ease-out
                hover:scale-[1.02]
              "
            >
              <img
                src="/images/office-1.jpeg"
                alt="Therapy office interior"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Image */}
            <div
              className="
                absolute
                -bottom-10
                -right-6
                w-[160px]
                h-[160px]
                sm:w-[180px]
                sm:h-[180px]
                md:w-[200px]
                md:h-[200px]
                rounded-full
                overflow-hidden
                bg-[var(--color-secondary)]
                shadow-lg
                transition-transform
                duration-700
                ease-out
                hover:scale-105
              "
            >
              <img
                src="/images/office-2.jpeg"
                alt="Therapy office detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
