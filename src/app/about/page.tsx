import type { Metadata } from "next";
import { CallToAction, FeatureCard, PageHero, Section } from "@/components/ui";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About SpendWise",
  description:
    "What SpendWise is, why it exists, and how it works: a simple personal finance app for logging expenses, setting budgets, and understanding your spending.",
  alternates: { canonical: "/about" },
  openGraph: { url: absoluteUrl("/about") },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`${site.name}: a clearer view of your money`}
        lead="SpendWise is a personal finance app that makes everyday spending easy to record, easy to understand, and easy to plan around."
      />

      <Section title="Our purpose" intro="Money stress often comes from not knowing. SpendWise replaces that uncertainty with a clear, current picture of your month.">
        <p className="max-w-3xl text-base leading-relaxed text-[#3E4A5C]">
          We built SpendWise around one idea: recording a payment should take seconds, and understanding
          your month should not need a spreadsheet, an accountant, or a special course. The app focuses on the
          things people actually do: log what they paid, keep an eye on their budget, and look back at trends
          to decide what to change.
        </p>
      </Section>

      <Section tone="white" title="What makes it different" intro="A focused tool, rather than a bank statement you have to decode.">
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard icon="🇮🇳" title="Made for India">
            Amounts are in rupees, and UPI payments can be tracked by the app used to pay.
          </FeatureCard>
          <FeatureCard icon="🧾" title="Your records, your account">
            Expenses, budgets, and salary belong to your account and are only visible after you sign in.
          </FeatureCard>
          <FeatureCard icon="📊" title="Clear, not cluttered">
            The home screen shows the essentials: income, spending, balance, budget, and recent activity.
          </FeatureCard>
        </div>
      </Section>

      <Section title="How it works">
        <ol className="grid list-decimal gap-4 pl-5 text-base leading-relaxed text-[#3E4A5C] md:grid-cols-2">
          <li>Create an account with your name, email, and a password.</li>
          <li>Add your salary record so the monthly balance reflects what you receive.</li>
          <li>Log expenses as you spend, with the category and payment method.</li>
          <li>Set monthly budgets and choose when they should warn you.</li>
          <li>Review the dashboard and insights to see where your money goes.</li>
        </ol>
      </Section>

      <CallToAction
        title="See it working on your own spending"
        text="Create an account and log your first expense. It takes less time than reading this page."
      />
    </>
  );
}
