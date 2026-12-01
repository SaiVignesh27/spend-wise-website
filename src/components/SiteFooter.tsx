import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-[#101828]">{site.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#6B7687]">{site.tagline} {site.description}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <p className="font-bold text-[#101828]">Explore</p>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-[#3E4A5C] hover:text-[#0B7A5E]">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm">
          <p className="font-bold text-[#101828]">Get started</p>
          <p className="mt-2 text-[#6B7687]">Track every rupee, set a budget, and stay on track each month.</p>
          <Link href={site.downloadUrl} className="mt-3 inline-block font-bold text-[#0B7A5E]">
            Get the app
          </Link>
        </div>
      </div>
      <div className="border-t border-[#E2E8F0] px-5 py-4 text-center text-xs text-[#6B7687]">
        © {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
