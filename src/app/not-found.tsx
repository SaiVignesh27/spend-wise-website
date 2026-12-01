import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-5 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">404</p>
      <h1 className="mt-3 text-4xl font-bold text-ink">This page could not be found</h1>
      <p className="mt-4 text-slate">The link may be out of date. Try one of the pages below.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-xl bg-brand px-5 py-2.5 font-bold text-white">Home</Link>
        <Link href="/features" className="rounded-xl border border-soft px-5 py-2.5 font-bold text-ink">Features</Link>
        <Link href="/faq" className="rounded-xl border border-soft px-5 py-2.5 font-bold text-ink">FAQ</Link>
      </div>
    </section>
  );
}
