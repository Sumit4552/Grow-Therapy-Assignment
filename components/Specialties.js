export default function Specialties() {
  const specialties = [
    {
      title: "Anxiety & Overthinking",
      description:
        "Specialized support for high-achievers who feel functional on the outside, but struggle with racing thoughts, panic, and internal tension.",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Trauma & EMDR",
      description:
        "A structured, body-oriented approach to healing past experiences, focused on nervous system regulation and building a sense of safety.",
      image:
        "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Burnout & Perfectionism",
      description:
        "Helping entrepreneurs and professionals reconnect with themselves after years of high-pressure living and chronic stress.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section className="w-full bg-[var(--color-secondary)] px-6 sm:px-10 md:px-12 py-24">
      {/* SECTION HEADER */}
      <div className="max-w-[1400px] mx-auto text-center mb-20">
        <h2 className="text-[clamp(2.4rem,4.5vw,4.5rem)] font-semibold tracking-tight text-[var(--color-primary)] mb-6">
          Clinical Focus
        </h2>

        <p className="max-w-2xl mx-auto text-[clamp(1rem,1.2vw,1.25rem)] text-[var(--color-primary)]/75 leading-relaxed">
          Dr. Maya Reynolds provides evidence-based psychological care tailored to 
          the realities of high-pressure environments.
        </p>
      </div>

      {/* CARDS */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {specialties.map((item, index) => (
          <div
            key={index}
            className="group flex flex-col items-center text-center bg-[var(--color-accent)] border border-[var(--color-primary)]/10 p-10 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl"
          >
            {/* IMAGE */}
            <div className="w-48 h-48 rounded-full overflow-hidden mb-10 transition-transform duration-700 group-hover:scale-105">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* TEXT */}
            <h3 className="text-2xl font-semibold text-[var(--color-primary)] mb-4">
              {item.title}
            </h3>

            <p className="text-[var(--color-primary)]/75 leading-relaxed text-base">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}