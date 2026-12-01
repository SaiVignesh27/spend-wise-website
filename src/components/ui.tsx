import Link from "next/link";
import { site } from "@/lib/site";

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="bg-gradient-to-br from-ink to-brand text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-mist">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{lead}</p>
      </div>
    </section>
  );
}

export function Section({
  id,
  title,
  intro,
  children,
  tone = "light",
}: {
  id?: string;
  title?: string;
  intro?: string;
  children: React.ReactNode;
  tone?: "light" | "white";
}) {
  return (
    <section id={id} className={tone === "white" ? "bg-white" : undefined}>
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        {title && (
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">{title}</h2>
            {intro && <p className="mt-4 text-lg leading-8 text-slate">{intro}</p>}
          </div>
        )}
        <div className={title ? "mt-10" : undefined}>{children}</div>
      </div>
    </section>
  );
}

export function FeatureCard({
  title,
  children,
  n,
}: {
  title: string;
  children: React.ReactNode;
  n: string;
}) {
  return (
    <article className="rounded-2xl border border-fog bg-white p-6">
      <span aria-hidden="true" className="text-sm font-bold tracking-widest text-brand">
        {n}
      </span>
      <h3 className="mt-3 text-lg font-semibold text-ink">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate">{children}</div>
    </article>
  );
}

export function CallToAction({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-br from-ink to-brand p-8 text-white md:flex-row md:items-center md:p-12">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-2 text-white/90">{text}</p>
        </div>
        <Link
          href={site.downloadUrl}
          className="rounded-xl bg-white px-6 py-3 text-base font-bold text-brand shadow-md hover:bg-brand-mist"
        >
          Get the app
        </Link>
      </div>
    </section>
  );
}
