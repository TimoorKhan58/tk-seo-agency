import Link from "next/link";

export default function NotFound() {
  return (
    <div className="border-b border-primary/10 bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          404
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-5 max-w-xl text-muted sm:text-lg">
          That URL does not exist or may have moved. Head back to the main
          sections or reach out and we will point you in the right direction.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3.5 text-center text-sm font-semibold text-primary transition hover:brightness-105"
          >
            Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-2xl border border-primary/15 bg-background px-6 py-3.5 text-center text-sm font-semibold text-primary transition hover:border-accent/40"
          >
            Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-2xl border border-primary/15 bg-background px-6 py-3.5 text-center text-sm font-semibold text-primary transition hover:border-accent/40"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
