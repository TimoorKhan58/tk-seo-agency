import Link from "next/link";
import { services } from "@/lib/services";

export function ServicesGrid() {
  return (
    <div className="service-grid">
      {services.map((service) => (
        <article className="service-card" id={service.anchor} key={service.slug}>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <Link prefetch={false} className="text-link" href={`/services/${service.slug}`}>Explore {service.title.toLowerCase()} <span aria-hidden="true">→</span></Link>
        </article>
      ))}
    </div>
  );
}
