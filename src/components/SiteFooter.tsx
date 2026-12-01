import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-fog bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-ink">{site.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-graphite">{site.tagline} {site.description}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <p className="font-bold text-ink">Explore</p>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-slate hover:text-brand">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm">
          <p className="font-bold text-ink">Get started</p>
          <p className="mt-2 text-graphite">Track every rupee, set a budget, and stay on track each month.</p>
          <Link href={site.downloadUrl} className="mt-3 inline-block font-bold text-brand">
            Get the app
          </Link>
        </div>
      </div>
      <div className="border-t border-fog px-5 py-4 text-center text-xs text-graphite">
        © {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
