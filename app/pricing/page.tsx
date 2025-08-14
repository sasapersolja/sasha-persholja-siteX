export const metadata = { title: "Tour" };
export default function PricingPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="h2 text-center">Upcoming Tour Dates</h1>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            { name: "Paris, France — Acoustic Night", price: "Nov 12", desc: "An intimate evening of music in the heart of Paris." },
            { name: "Berlin, Germany — Live Band", price: "Nov 20", desc: "Full band performance featuring special guests." },
            { name: "London, UK — Grand Finale", price: "Dec 2", desc: "The final show of the year — a night to remember." },
          ].map((t) => (
            <div key={t.name} className="card p-6 text-center">
              <div className="text-xl font-semibold">{t.name}</div>
              <div className="text-4xl font-bold mt-2">{t.price}</div>
              <p className="text-gray-600 mt-2">{t.desc}</p>
              <a href="/contact" className="btn-primary mt-4">Choose {t.name}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}