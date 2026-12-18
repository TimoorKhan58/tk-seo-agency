import Link from "next/link";
import { auditPath } from "@/lib/services";

const heroSizes = "(max-width: 760px) calc(100vw - 36px), (max-width: 1240px) 44vw, 540px";

export function Hero() {
  return (
    <section className="hero shell">
      <div className="hero-copy">
        <p className="eyebrow hero-location">Islamabad-based · Working remotely</p>
        <h1>SEO & websites for <em>service businesses.</em></h1>
        <p className="lede">Help more of the right customers find you on Google and give them a clear way to enquire when they land on your site.</p>
        <div className="actions">
          <Link prefetch={false} className="button" href={auditPath}>Get a free SEO audit <span aria-hidden="true">→</span></Link>
          <Link prefetch={false} className="button button-outline" href="/portfolio">See our work <span aria-hidden="true">→</span></Link>
        </div>
        <p className="hero-note">Start with one page and up to three priorities.</p>
      </div>
      <div className="hero-image">
        <picture>
          <source
            type="image/avif"
            srcSet="/agency-studio-small.avif 480w, /agency-studio-medium.avif 800w, /agency-studio.avif 1280w"
            sizes={heroSizes}
          />
          <img
            src="/agency-studio.webp"
            srcSet="/agency-studio-small.webp 480w, /agency-studio-medium.webp 800w, /agency-studio.webp 1280w"
            sizes={heroSizes}
            width={1280}
            height={960}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
    </section>
  );
}
