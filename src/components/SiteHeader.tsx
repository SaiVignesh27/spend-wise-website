import Link from "next/link";
import Image from "next/image";
import { navLinks, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-fog bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <Image src="/logo.png" alt="" width={36} height={36} priority className="rounded-xl" />
          <span className="text-lg font-bold tracking-tight text-ink">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={site.downloadUrl}
            className="rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-dark"
          >
            Get the app
          </Link>
        </nav>

        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-mist">
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 flex w-56 flex-col gap-1 rounded-2xl border border-fog bg-white p-3 "
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate hover:bg-brand-mist"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={site.downloadUrl}
              className="mt-1 rounded-xl bg-brand px-3 py-2 text-center text-sm font-bold text-white"
            >
              Get the app
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
