import Image from "next/image";
import Link from "next/link";
import { CASE_STUDY_PATH } from "@/lib/constants";

export function CaseStudy() {
  return (
    <article className="case-feature">
      <Link prefetch={false} href={CASE_STUDY_PATH} className="case-image" aria-label="View the City Center B-17 case study">
        <Image src="/city-center.webp" width={1440} height={990}
          sizes="(max-width: 760px) 92vw, (max-width: 1240px) 50vw, 670px"
          alt="City Center B-17 website featuring a property search, rental information and viewing links" />
      </Link>
      <div className="case-copy">
        <p className="eyebrow">Property leasing · Islamabad</p>
        <h3>City Center B-17</h3>
        <p>A leasing website that helps visitors compare shops, flats and offices, understand typical rents and request photos or a viewing on WhatsApp.</p>
        <Link prefetch={false} className="text-link" href={CASE_STUDY_PATH}>View the City Center case study <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
