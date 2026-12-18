import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell page-intro">
      <h1>Page not found.</h1>
      <p className="lede">The page may have moved. You can return home or explore our services.</p>
      <div className="actions">
        <Link className="button" href="/">Back to home</Link>
        <Link className="button button-outline" href="/services">See services</Link>
      </div>
    </section>
  );
}
