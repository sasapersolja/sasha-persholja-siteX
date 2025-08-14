import Link from "next/link";

export function CTA() {
  return (
    <section className="section">
      <div className="container text-center">
        <h2 className="h2">Ready to launch something great?</h2>
        <p className="lead mt-3">Deploy to Vercel in minutes and scale effortlessly.</p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <Link href="/contact" className="btn-primary">Start your project</Link>
          <Link href="/about" className="btn-outline">Learn more</Link>
        </div>
      </div>
    </section>
  );
}