export const services = [
  {
    slug: "local-seo",
    anchor: "local",
    title: "Local SEO",
    searchTitle: "Local SEO Services in Islamabad",
    description: "Make it easier for nearby customers to find your business, compare your services and get in touch from Google Search and Maps.",
    fit: "For service businesses with a real location or service area, especially when customers search by neighbourhood or city.",
    deliverables: [
      ["Google Business Profile review", "Review eligibility, categories, services and business details. Identify updates you can approve and keep accurate."],
      ["Service and location pages", "Map customer searches to your existing pages and identify where a useful service or location page is missing."],
      ["Tracking and next steps", "Set a baseline for search visibility and agree how to measure calls, enquiries or bookings where the data is available."],
    ],
    question: "Do I need a shopfront to work on local SEO?",
    answer: "A business may serve customers at their locations. Google Business Profile eligibility and address display depend on how your business operates. We’ll review the setup before recommending changes.",
  },
  {
    slug: "website-development",
    anchor: "web",
    title: "Website development",
    searchTitle: "Website Development for Service Businesses",
    description: "Build or rebuild a fast, mobile-first site that explains what you sell and gives customers a straightforward way to enquire.",
    fit: "For service businesses that need a new website or have an existing site that makes their offer hard to understand or enquire about.",
    deliverables: [
      ["Page structure and copy", "Plan page hierarchy around your offers, locations and common buying questions, with copy written for real visitors."],
      ["Responsive development", "Build and test your key pages, navigation and conversion paths on mobile and desktop."],
      ["Launch checks", "Review metadata, internal links, crawl directives and migration redirects. Verify the main enquiry journey before launch."],
    ],
    question: "Can you rebuild an existing site without changing its domain?",
    answer: "Yes. We can keep the domain and preserve valuable URLs where possible. When a URL needs to change, we map old URLs to relevant new pages and test the redirects.",
  },
  {
    slug: "technical-seo-audit",
    anchor: "audit",
    title: "Technical SEO audit",
    searchTitle: "Technical SEO Audit & Consulting",
    description: "Find the issues that affect discovery and usability, then get an action list your developer can work through.",
    fit: "For teams planning a redesign, investigating indexing problems or unsure which SEO work to tackle first.",
    deliverables: [
      ["Discoverability checks", "Review response codes, canonical tags, robots directives, rendering and sitemap coverage."],
      ["Page and performance review", "Check internal links, metadata, mobile layouts and lab performance. Use Search Console and field metrics where access and data are available."],
      ["Prioritised action list", "Receive a written list of findings with affected URLs, suggested fixes and a way to verify each change."],
    ],
    question: "How does the free review differ from a full audit?",
    answer: "The free review covers one public page and surfaces up to three priorities. A full audit covers the agreed site scope and includes a documented implementation plan.",
  },
  {
    slug: "international-seo",
    anchor: "global",
    title: "International SEO",
    searchTitle: "International SEO Strategy for Service Businesses",
    description: "Plan how customers in different countries discover and understand your services, from site structure to market-specific content.",
    fit: "For teams already serving customers in more than one market or preparing a launch with a clear target country and offer.",
    deliverables: [
      ["Market and search review", "Compare how customers describe your services and what local search results prioritise in your chosen countries."],
      ["Site and content plan", "Decide when a market needs its own page or locale. Review regional URLs, canonical rules and hreflang where they apply."],
      ["Market-level reporting", "Plan how to evaluate impressions, clicks and enquiries by market using the data your business can access."],
    ],
    question: "Which markets do you support?",
    answer: "TK Digital works remotely from Pakistan and can scope projects for the UK, US, UAE and other English-language markets.",
  },
] as const;

export type Service = (typeof services)[number];
export const auditPath = "/contact#enquiry";
