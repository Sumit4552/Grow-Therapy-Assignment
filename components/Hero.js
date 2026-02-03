

import React from 'react';

export default function Hero() {
  return (
    <section
      className="
        relative w-full max-w-[1600px] mx-auto 
        min-h-[100vh] md:min-h-[120vh]
        flex flex-col md:flex-row
        items-center justify-center
        px-6 sm:px-10 md:px-12 py-12
        md:gap-[5vw] 
        overflow-hidden
        lg:gap-[14vw]
        md:gap-[10vw]
      "
    >
      {/* IMAGE SECTION */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end z-10">
        <div
          className="
            relative
            w-[250px] h-[350px]
            md:w-[38vw] 
            md:h-[64vh]
            lg:h-[130vh]
            rounded-t-[100vw]
            bg-[var(--color-sand)] shadow-xl
            overflow-hidden
            transition-all duration-700 ease-out
          "
        >
          <img
            src="/images/hero-img.png"
            alt="Person holding bouquet of flowers"
            loading="eager"
            className="
              w-full h-full
              object-cover
              transition-transform duration-[1500ms] ease-out
              hover:scale-110
            "
          />
        </div>
      </div>

      {/* TEXT SECTION */}
      <div
        className="
          w-full  flex flex-col
          items-center md:items-start justify-center
          text-center md:text-left
          mt-10 md:mt-0 z-10
          lg:text-center 
        "
      >
        <h1
          className="
            text-[clamp(2.5rem,5vw,5rem)]
            leading-[1.1] font-semibold tracking-tight
            text-[var(--color-primary)] mb-4
          "
        >
          Live your life
          <span className="block md:translate-x-4 transition-transform duration-500">
            in full bloom
          </span>
        </h1>

        <p
          className="
            text-[clamp(1rem,1.2vw,1.25rem)]
            text-[var(--color-primary)]/80
            mb-8 max-w-md font-medium leading-relaxed
          "
        >
          Dr. Maya Reynolds, PsyD - Sant Monica
        </p>

        <a
          href="#"
          aria-label="Connect with me"
          className="
            group inline-flex items-center justify-center
            px-10 py-5
            border border-[var(--color-primary)]
            text-[13px] font-extrabold uppercase tracking-[0.25em]
            text-[var(--color-primary)] bg-transparent
            transition-all duration-500 ease-in-out
            hover:bg-black hover:text-white hover:px-12
          "
        >
          CONNECT WITH ME
          <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
        </a>
      </div>
    </section>
  );
}