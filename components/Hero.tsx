import Link from "next/link";
import { auditPath } from "@/lib/services";

export function Hero() {
  return (
    <section className="hero shell">
      <div className="hero-copy">
        <p className="eyebrow hero-location">Islamabad-based · Working remotely</p>
        <h1>SEO & websites for <em>service businesses.</em></h1>
        <p className="lede">Help more of the right customers find you on Google and give them a clear way to enquire when they land on your site.</p>
        <div className="actions">
          <Link className="button" href={auditPath}>Get a free SEO audit <span aria-hidden="true">→</span></Link>
          <Link className="button button-outline" href="/portfolio">See our work <span aria-hidden="true">→</span></Link>
        </div>
        <p className="hero-note">Start with one page and up to three priorities.</p>
      </div>
      <div className="hero-image">
        {/* The static variants ship with the release and need no on-demand image transform. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/agency-studio.webp"
          srcSet="/agency-studio-small.webp 480w, /agency-studio-medium.webp 800w, /agency-studio.webp 1280w"
          sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1240px) 44vw, 540px"
          width={1280}
          height={960}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </section>
  );
}
