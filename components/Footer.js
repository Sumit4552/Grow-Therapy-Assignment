export default function Footer() {
  return (
    <footer className="bg-[var(--color-secondary)] text-[var(--color-primary)]">

      {/* MAIN FOOTER */}
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 py-20">
        <div
          className="
            grid grid-cols-1 md:grid-cols-3
            gap-y-16 md:gap-y-0
            text-center md:text-left
          "
        >
          {/* LEFT / TOP */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-3xl font-medium mb-6">
              Lilac Template
            </h3>

            <p className="text-base opacity-80 leading-relaxed mb-6">
              Address: 123th Street 45 W, <br />
              Santa Monica, CA 90401
            </p>

            <div className="text-base opacity-80 space-y-1">
              <p className="underline underline-offset-4">
                email@example.com
              </p>
              <p className="underline underline-offset-4">
                (555) 555-5555
              </p>
            </div>
          </div>

          {/* CENTER */}
          <div className="flex flex-col items-center">
            <h4 className="text-3xl font-medium mb-6">
              Hours
            </h4>

            <p className="text-base opacity-80 leading-relaxed">
              Monday – Friday <br />
              10am – 6pm
            </p>
          </div>

          {/* RIGHT / BOTTOM */}
          <div className="flex flex-col items-center md:items-end">
            <h4 className="text-3xl font-medium mb-6">
              Find
            </h4>

            <ul className="space-y-3 text-base opacity-80">
              <li>
                <a className="underline underline-offset-4" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="underline underline-offset-4" href="#">
                  Contact
                </a>
              </li>
              <li>
                <a className="underline underline-offset-4" href="#">
                  Blog
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bg-[var(--color-sand)]/60 py-8 px-6 text-center text-xs opacity-70">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-4">
          <a className="underline underline-offset-2" href="#">
            Privacy & Cookies Policy
          </a>
          <a className="underline underline-offset-2" href="#">
            Good Faith Estimate
          </a>
          <a className="underline underline-offset-2" href="#">
            Website Terms & Conditions
          </a>
          <a className="underline underline-offset-2" href="#">
            Disclaimer
          </a>
        </div>

        <p className="mb-2">
          Website Template Credits: <span className="underline">Go Bloom Creative</span>
        </p>

        <p className="uppercase tracking-widest text-[10px]">
          All Rights Reserved © 2024 Your Business Name Here, LLC.
        </p>
      </div>
    </footer>
  );
}
