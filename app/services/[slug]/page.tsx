import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildPageMetadata, serviceJsonLd } from "@/lib/seo";
import { services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return buildPageMetadata({ title: service.searchTitle, description: service.description, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Services", path: "/services" },
        { name: service.title, path: `/services/${slug}` },
      ])} />
      <JsonLd data={serviceJsonLd(service)} />
      <section className="shell page-intro">
        <Link className="text-link back-link" href="/services"><span aria-hidden="true">←</span> All services</Link>
        <h1>{service.searchTitle}.</h1>
        <p className="lede">{service.description}</p>
        <Link className="button" href={`/contact?service=${slug}#enquiry`}>Discuss {service.title.toLowerCase()} <span aria-hidden="true">↗</span></Link>
      </section>
      <section className="section cool-section"><div className="shell">
        <div className="section-heading">
          <h2>What’s included</h2><p>{service.fit}</p>
        </div>
        <div className="process-grid">{service.deliverables.map(([title, description]) => (
          <article key={title}><h3>{title}</h3><p>{description}</p></article>
        ))}</div>
      </div></section>
      <section className="shell section prose">
        <h2>{service.question}</h2><p>{service.answer}</p>
        <Link className="text-link" href="/portfolio/city-center-b17">See what we built for City Center B-17 <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
