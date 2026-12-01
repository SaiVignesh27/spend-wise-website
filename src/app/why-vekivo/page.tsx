import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction, FeatureCard, PageHero, Section } from "@/components/ui";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Why VEKIVO",
  description:
    "Why VEKIVO is worth using: small UPI and card payments add up, a monthly budget makes spending visible, and a few minutes a week keeps your finances in control.",
  alternates: { canonical: "/why-vekivo" },
  openGraph: { url: absoluteUrl("/why-vekivo") },
};

const reasons = [
  {
    title: "Small payments add up",
    text: "A coffee here, a UPI transfer there, a subscription renewal you forgot. Individually they feel small. Together they decide whether you reach the end of the month with money left.",
  },
  {
    title: "You cannot manage what you cannot see",
    text: "Most people guess where their money went. A clear list of expenses, by category and payment method, replaces guesswork with facts you can act on.",
  },
  {
    title: "Budgets work when they warn you early",
    text: "A budget only helps if you know it is running out before it is gone. VEKIVO lets you choose the alert percentage, so you can slow down while there is still room to adjust.",
  },
  {
    title: "UPI changed how we pay",
    text: "Most everyday payments in India now go through UPI, often without a receipt. Tracking by UPI app shows exactly where those payments go.",
  },
  {
    title: "A few minutes a week is enough",
    text: "Logging an expense takes seconds. Reviewing the month takes a glance at the dashboard. Small, regular habits beat a big clean-up once a year.",
  },
  {
    title: "Your records stay with your account",
    text: "Each person's expenses, budgets, and salary belong to their own account, and access requires signing in.",
  },
];

export default function WhyVEKIVOPage() {
  return (
    <>
      <PageHero
        eyebrow="Why VEKIVO"
        title="Why it matters to know where your money goes"
        lead="Budgets fail quietly. Most people do not overspend in one big purchase. They overspend through many small ones they never recorded."
      />

      <Section title="What VEKIVO changes" intro="A simple routine that turns spending into a clear monthly picture.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <FeatureCard key={reason.title} n={String(i + 1).padStart(2, "0")} title={reason.title}>
              {reason.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section tone="white" title="Who it is for" intro="VEKIVO is designed for people who want a clear view of their own money without a complicated setup.">
        <ul className="grid gap-4 text-base text-slate md:grid-cols-2">
          <li className="rounded-xl bg-pearl p-5">
            <strong className="text-ink">Salaried professionals</strong> who want to know what is left after rent, bills, and spending.
          </li>
          <li className="rounded-xl bg-pearl p-5">
            <strong className="text-ink">Students and first-time earners</strong> learning to budget for the first time.
          </li>
          <li className="rounded-xl bg-pearl p-5">
            <strong className="text-ink">Households and couples</strong> who want each person&apos;s spending on their own account.
          </li>
          <li className="rounded-xl bg-pearl p-5">
            <strong className="text-ink">Anyone paying mostly by UPI</strong> who wants to see which apps take most of their money.
          </li>
        </ul>
      </Section>

      <Section title="How it compares to a spreadsheet">
        <div className="overflow-x-auto rounded-2xl border border-fog bg-white">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="sr-only">Comparison of VEKIVO with a manual spreadsheet</caption>
            <thead className="bg-brand-mist text-ink">
              <tr>
                <th scope="col" className="px-5 py-3 font-bold">Task</th>
                <th scope="col" className="px-5 py-3 font-bold">Spreadsheet</th>
                <th scope="col" className="px-5 py-3 font-bold">{site.name}</th>
              </tr>
            </thead>
            <tbody className="text-slate">
              <tr className="border-t border-fog">
                <td className="px-5 py-3">Logging a payment</td>
                <td className="px-5 py-3">Open the file, find the row, type it in</td>
                <td className="px-5 py-3">A few taps on your phone</td>
              </tr>
              <tr className="border-t border-fog">
                <td className="px-5 py-3">Warning before overspending</td>
                <td className="px-5 py-3">You must check manually</td>
                <td className="px-5 py-3">Alerts at the percentage you choose</td>
              </tr>
              <tr className="border-t border-fog">
                <td className="px-5 py-3">Seeing UPI spending by app</td>
                <td className="px-5 py-3">Build a formula yourself</td>
                <td className="px-5 py-3">Built in, with filters</td>
              </tr>
              <tr className="border-t border-fog">
                <td className="px-5 py-3">Catching a repeated entry</td>
                <td className="px-5 py-3">Easy to miss</td>
                <td className="px-5 py-3">Duplicate warning before saving</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-slate">
          Ready to see the details? Read the <Link className="font-bold text-brand underline" href="/features">full feature guide</Link>, or the <Link className="font-bold text-brand underline" href="/faq">frequently asked questions</Link>.
        </p>
      </Section>

      <CallToAction
        title="Take control of this month"
        text="Set one budget today. The first week of logging is what makes the habit stick."
      />
    </>
  );
}
