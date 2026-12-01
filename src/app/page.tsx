import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CallToAction, FeatureCard, Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name}: Track expenses and budgets in rupees` },
  description:
    "SpendWise is a personal expense tracker and budget app. Log spending in seconds, set monthly budgets with alerts, and see where your money goes, with UPI and bank payment tracking.",
  alternates: { canonical: "/" },
};

const steps = [
  {
    n: "1",
    title: "Log an expense in seconds",
    text: "Add the item, amount, category, and how you paid: cash, card, UPI, or bank transfer.",
  },
  {
    n: "2",
    title: "Set a monthly budget",
    text: "Cap your overall spending or individual categories. Choose the percentage at which you want an alert.",
  },
  {
    n: "3",
    title: "Understand your month",
    text: "See this month's income, spending, and balance, plus trends and category breakdowns.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: absoluteUrl("/"),
          description: site.description,
          inLanguage: "en-IN",
        }}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#101828] via-[#0B5E4A] to-[#14A37F] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#7CF2D0]">
              Personal finance for India
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Know where every rupee goes.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              SpendWise helps you log expenses, stay inside a monthly budget, and understand your
              spending without a spreadsheet. Built for everyday payments, including UPI.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={site.downloadUrl}
                className="rounded-xl bg-white px-6 py-3 text-base font-bold text-[#0B7A5E] shadow-lg hover:bg-[#E6F4EE]"
              >
                Get the app
              </Link>
              <Link
                href="/features"
                className="rounded-xl border border-white/40 px-6 py-3 text-base font-bold text-white hover:bg-white/10"
              >
                See the features
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="rounded-3xl bg-white p-6 shadow-2xl">
              <Image
                src="/logo-wordmark.png"
                alt="SpendWise: Your money, clearly."
                width={560}
                height={176}
                priority
                className="h-auto w-full max-w-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <Section
        title="Why people use SpendWise"
        intro="Most people lose track of small payments. A few UPI transfers and card swipes add up fast. SpendWise makes the month visible at a glance."
        tone="white"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard icon="⚡" title="Fast to log">
            Add an expense in a few taps, with the category and payment method, so you do not put it off.
          </FeatureCard>
          <FeatureCard icon="🎯" title="Stay on budget">
            Set an overall or category budget and get a notification when spending reaches the limit you chose.
          </FeatureCard>
          <FeatureCard icon="🔍" title="See the pattern">
            Spot your biggest categories and six-month trend, so changes are easy to decide on.
          </FeatureCard>
        </div>
      </Section>

      <Section
        title="How it works"
        intro="Three steps from a forgotten payment to a clear monthly picture."
      >
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B7A5E] font-extrabold text-white">
                {step.n}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#101828]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3E4A5C]">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-[#3E4A5C]">
          Want the full list? Read the <Link className="font-bold text-[#0B7A5E] underline" href="/features">complete feature guide</Link>.
        </p>
      </Section>

      <Section tone="white" title="Built for real everyday spending">
        <ul className="grid gap-4 text-base text-[#3E4A5C] md:grid-cols-2">
          <li className="rounded-xl bg-[#F6F8FA] p-5">Amounts in Indian rupees (₹) throughout the app.</li>
          <li className="rounded-xl bg-[#F6F8FA] p-5">Track UPI payments by app: Google Pay, PhonePe, Paytm, BHIM, Amazon Pay, and others.</li>
          <li className="rounded-xl bg-[#F6F8FA] p-5">Get warned about a possible duplicate before saving an expense.</li>
          <li className="rounded-xl bg-[#F6F8FA] p-5">Use it on your phone, or in a web browser on a laptop.</li>
        </ul>
      </Section>

      <CallToAction
        title="Start the month with a clear view"
        text="Log your first expense in under a minute and see your balance update right away."
      />
    </>
  );
}
