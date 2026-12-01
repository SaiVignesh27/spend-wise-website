import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction, FeatureCard, PageHero, Section } from "@/components/ui";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Why use a personal expense tracker like SpendWise",
  description:
    "Why SpendWise is worth using: small UPI and card payments add up, a monthly budget makes spending visible, and a few minutes a week keeps your finances in control.",
  alternates: { canonical: "/why-spendwise" },
  openGraph: { url: absoluteUrl("/why-spendwise") },
};

const reasons = [
  {
    icon: "💸",
    title: "Small payments add up",
    text: "A coffee here, a UPI transfer there, a subscription renewal you forgot. Individually they feel small. Together they decide whether you reach the end of the month with money left.",
  },
  {
    icon: "🧭",
    title: "You cannot manage what you cannot see",
    text: "Most people guess where their money went. A clear list of expenses, by category and payment method, replaces guesswork with facts you can act on.",
  },
  {
    icon: "🚦",
    title: "Budgets work when they warn you early",
    text: "A budget only helps if you know it is running out before it is gone. SpendWise lets you choose the alert percentage, so you can slow down while there is still room to adjust.",
  },
  {
    icon: "📱",
    title: "UPI changed how we pay",
    text: "Most everyday payments in India now go through UPI, often without a receipt. Tracking by UPI app shows exactly where those payments go.",
  },
  {
    icon: "⏱️",
    title: "A few minutes a week is enough",
    text: "Logging an expense takes seconds. Reviewing the month takes a glance at the dashboard. Small, regular habits beat a big clean-up once a year.",
  },
  {
    icon: "🔒",
    title: "Your records stay with your account",
    text: "Each person's expenses, budgets, and salary belong to their own account, and access requires signing in.",
  },
];

export default function WhySpendWisePage() {
  return (
    <>
      <PageHero
        eyebrow="Why SpendWise"
        title="Why it matters to know where your money goes"
        lead="Budgets fail quietly. Most people do not overspend in one big purchase. They overspend through many small ones they never recorded."
      />

      <Section title="What SpendWise changes" intro="A simple routine that turns spending into a clear monthly picture.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <FeatureCard key={reason.title} icon={reason.icon} title={reason.title}>
              {reason.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section tone="white" title="Who it is for" intro="SpendWise is designed for people who want a clear view of their own money without a complicated setup.">
        <ul className="grid gap-4 text-base text-[#3E4A5C] md:grid-cols-2">
          <li className="rounded-xl bg-[#F6F8FA] p-5">
            <strong className="text-[#101828]">Salaried professionals</strong> who want to know what is left after rent, bills, and spending.
          </li>
          <li className="rounded-xl bg-[#F6F8FA] p-5">
            <strong className="text-[#101828]">Students and first-time earners</strong> learning to budget for the first time.
          </li>
          <li className="rounded-xl bg-[#F6F8FA] p-5">
            <strong className="text-[#101828]">Households and couples</strong> who want each person&apos;s spending on their own account.
          </li>
          <li className="rounded-xl bg-[#F6F8FA] p-5">
            <strong className="text-[#101828]">Anyone paying mostly by UPI</strong> who wants to see which apps take most of their money.
          </li>
        </ul>
      </Section>

      <Section title="How it compares to a spreadsheet">
        <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="sr-only">Comparison of SpendWise with a manual spreadsheet</caption>
            <thead className="bg-[#E6F4EE] text-[#101828]">
              <tr>
                <th scope="col" className="px-5 py-3 font-bold">Task</th>
                <th scope="col" className="px-5 py-3 font-bold">Spreadsheet</th>
                <th scope="col" className="px-5 py-3 font-bold">{site.name}</th>
              </tr>
            </thead>
            <tbody className="text-[#3E4A5C]">
              <tr className="border-t border-[#E2E8F0]">
                <td className="px-5 py-3">Logging a payment</td>
                <td className="px-5 py-3">Open the file, find the row, type it in</td>
                <td className="px-5 py-3">A few taps on your phone</td>
              </tr>
              <tr className="border-t border-[#E2E8F0]">
                <td className="px-5 py-3">Warning before overspending</td>
                <td className="px-5 py-3">You must check manually</td>
                <td className="px-5 py-3">Alerts at the percentage you choose</td>
              </tr>
              <tr className="border-t border-[#E2E8F0]">
                <td className="px-5 py-3">Seeing UPI spending by app</td>
                <td className="px-5 py-3">Build a formula yourself</td>
                <td className="px-5 py-3">Built in, with filters</td>
              </tr>
              <tr className="border-t border-[#E2E8F0]">
                <td className="px-5 py-3">Catching a repeated entry</td>
                <td className="px-5 py-3">Easy to miss</td>
                <td className="px-5 py-3">Duplicate warning before saving</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-[#3E4A5C]">
          Ready to see the details? Read the <Link className="font-bold text-[#0B7A5E] underline" href="/features">full feature guide</Link>, or the <Link className="font-bold text-[#0B7A5E] underline" href="/faq">frequently asked questions</Link>.
        </p>
      </Section>

      <CallToAction
        title="Take control of this month"
        text="Set one budget today. The first week of logging is what makes the habit stick."
      />
    </>
  );
}
