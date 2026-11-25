import { Link } from "react-router-dom";
import { ArrowUpRight, FileText, Map, Quote, Send, Wrench } from "lucide-react";
import PageHeader from "../components/PageHeader";

const groups = [
  {
    title: "Main Pages",
    icon: Map,
    links: [
      { label: "Home", to: "/", text: "Brand overview, company highlights and quick access to key sections." },
      { label: "About", to: "/about", text: "Company background, mission, vision, values and credentials." },
      { label: "Services", to: "/services", text: "Complete geospatial, surveying, GNSS rental and GPS tracking services." },
      { label: "Projects", to: "/projects", text: "Selected cadastral, GIS and engineering project examples." },
    ],
  },
  {
    title: "Technology & Equipment",
    icon: Wrench,
    links: [
      { label: "Technology", to: "/technology", text: "LiBase2 RTK spotlight, CORS network and field technology overview." },
      { label: "LiDAR Equipment", to: "/equipment", text: "LiGrip O2 Lite and LiGrip O2 SLAM LiDAR equipment used on projects." },
      { label: "GNSS & Tracking", to: "/gnss-tracking", text: "CHC GNSS sale/rental, HCE 320 controller and GPS car tracking services." },
    ],
  },
  {
    title: "Conversion Pages",
    icon: Send,
    links: [
      { label: "Contact", to: "/contact", text: "Working inquiry form, address, phone numbers and office information." },
      { label: "Quote Builder", to: "/quote", text: "Interactive multi-step quote builder with indicative pricing." },
    ],
  },
  {
    title: "Technical Sitemap",
    icon: FileText,
    links: [
      { label: "XML Sitemap", to: "/sitemap.xml", text: "Static sitemap file for crawlers and deployment checks.", external: true },
      { label: "Robots.txt", to: "/robots.txt", text: "Crawler instructions referencing the XML sitemap.", external: true },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <PageHeader
        kicker="SITE MAP"
        title="Website"
        accent="navigation map."
        subtitle="A complete index of Landgrid Uganda Limited website pages, services, equipment pages and conversion flows."
        crumbs={[{ label: "Sitemap" }]}
      />

      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-2">
            {groups.map((group) => {
              const Icon = group.icon;
              return (
                <section
                  key={group.title}
                  className="rounded-3xl border border-forest-800/10 bg-white p-7 shadow-sm lg:p-9"
                >
                  <div className="mb-6 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest-950 text-gold-500">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-extrabold text-forest-950">
                        {group.title}
                      </h2>
                      <p className="font-mono mt-1 text-[10px] tracking-[0.25em] text-forest-500">
                        {group.links.length} LINKS
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {group.links.map((item) => {
                      const content = (
                        <>
                          <span>
                            <span className="font-display block text-[15px] font-bold text-forest-950">
                              {item.label}
                            </span>
                            <span className="mt-1 block text-[12.5px] leading-relaxed text-forest-900/65">
                              {item.text}
                            </span>
                          </span>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-gold-600 transition-transform duration-300 group-hover:rotate-45" />
                        </>
                      );

                      return "external" in item && item.external ? (
                        <a
                          key={item.label}
                          href={item.to}
                          className="group flex items-start justify-between gap-5 rounded-2xl border border-forest-100 bg-forest-50/70 px-5 py-4 transition-all duration-300 hover:border-gold-500/40 hover:bg-gold-50"
                        >
                          {content}
                        </a>
                      ) : (
                        <Link
                          key={item.label}
                          to={item.to}
                          className="group flex items-start justify-between gap-5 rounded-2xl border border-forest-100 bg-forest-50/70 px-5 py-4 transition-all duration-300 hover:border-gold-500/40 hover:bg-gold-50"
                        >
                          {content}
                        </Link>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-8 rounded-3xl bg-forest-950 p-8 text-ivory lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="font-mono text-[10px] tracking-[0.35em] text-gold-400">
                  NEXT STEP
                </div>
                <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight">
                  Need help choosing a service?
                </h2>
                <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-forest-100/70">
                  Use the quote builder to select your services, region, equipment and deliverables.
                </p>
              </div>
              <Link
                to="/quote"
                className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-gold-500 px-7 py-3.5 text-[13px] font-bold text-forest-950 transition-all duration-300 hover:bg-gold-400"
              >
                <Quote className="h-4 w-4" /> Build a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}