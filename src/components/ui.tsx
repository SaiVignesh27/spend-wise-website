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
    <section className="bg-gradient-to-br from-[#101828] via-[#0B7A5E] to-[#14A37F] text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <p className="text-sm font-bold uppercase tracking-widest text-[#7CF2D0]">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{lead}</p>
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
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        {title && (
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#101828] md:text-4xl">{title}</h2>
            {intro && <p className="mt-3 text-lg leading-relaxed text-[#3E4A5C]">{intro}</p>}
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
  icon,
}: {
  title: string;
  children: React.ReactNode;
  icon: string;
}) {
  return (
    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
      <div
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F4EE] text-xl"
      >
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-bold text-[#101828]">{title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-[#3E4A5C]">{children}</div>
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
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0B7A5E] p-8 text-white md:flex-row md:items-center md:p-12">
        <div className="max-w-xl">
          <h2 className="text-2xl font-extrabold md:text-3xl">{title}</h2>
          <p className="mt-2 text-white/85">{text}</p>
        </div>
        <Link
          href={site.downloadUrl}
          className="rounded-xl bg-white px-6 py-3 text-base font-bold text-[#0B7A5E] shadow-md hover:bg-[#E6F4EE]"
        >
          Get the app
        </Link>
      </div>
    </section>
  );
}
