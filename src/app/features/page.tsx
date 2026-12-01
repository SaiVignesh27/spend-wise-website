import type { Metadata } from "next";
import { CallToAction, FeatureCard, PageHero, Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Features: expenses, budgets, insights and more",
  description:
    "Explore SpendWise features: expense logging with UPI and card tracking, monthly budgets with alerts, spending insights, salary-based balance, and search and date filters.",
  alternates: { canonical: "/features" },
  openGraph: { url: absoluteUrl("/features") },
};

const groups = [
  {
    id: "expenses",
    title: "Expenses",
    intro: "A complete record of what you spent, and how you paid.",
    items: [
      {
        title: "Add, edit, and delete",
        text: "Record the item, a positive amount, the category, the date and time, and optional notes. Edit or remove any entry, with a confirmation before deleting.",
      },
      {
        title: "Payment method tracking",
        text: "Choose cash, card, UPI, or bank transfer. For UPI, pick the app you paid with: Google Pay, PhonePe, Paytm, BHIM, Amazon Pay, or another app.",
      },
      {
        title: "Transaction details",
        text: "Keep the transaction reference for a payment and read the full details of any expense in one place.",
      },
      {
        title: "Duplicate warning",
        text: "If an expense looks like one you already saved, the app asks you to confirm before it is recorded twice.",
      },
    ],
  },
  {
    id: "search",
    title: "Search and filters",
    intro: "Find any payment in seconds, however long your history is.",
    items: [
      {
        title: "Search by name or category",
        text: "Type part of an item name, a category, or a UPI app and see matching expenses right away.",
      },
      {
        title: "Filter by category and payment",
        text: "Narrow the list by category, payment method, or UPI app, and see how many transactions match and their total.",
      },
      {
        title: "Filter by date range",
        text: "Choose all dates, the last 7 or 30 days, this month, or pick your own range from a calendar.",
      },
    ],
  },
  {
    id: "budgets",
    title: "Budgets and alerts",
    intro: "Decide how much you want to spend, and know when you are getting close.",
    items: [
      {
        title: "Monthly budgets",
        text: "Set one budget for overall spending and separate budgets for individual categories, for the current month.",
      },
      {
        title: "Progress at a glance",
        text: "See how much you have spent against each limit, the percentage used, and a progress indicator.",
      },
      {
        title: "Alerts you choose",
        text: "Pick the percentage at which a budget should warn you, from 25% up to 100%, or enter your own. You get a notification when it is reached.",
      },
    ],
  },
  {
    id: "insights",
    title: "Insights",
    intro: "Understand your spending patterns, not just the totals.",
    items: [
      {
        title: "Six-month trend",
        text: "A line chart of monthly spending over the last six months, so you can see whether you are spending more or less over time.",
      },
      {
        title: "Category breakdown",
        text: "A ranked view of this month's spending by category, with amounts, shares, and proportional bars.",
      },
      {
        title: "Filter the charts",
        text: "View insights for a particular payment method or UPI app, so you can see how much goes through UPI, for example.",
      },
    ],
  },
  {
    id: "dashboard",
    title: "Home dashboard and profile",
    intro: "Your month on one screen, with a salary record that keeps the balance honest.",
    items: [
      {
        title: "Monthly summary",
        text: "This month's take-home income, total spending, net balance, and budget, plus your most recent expenses.",
      },
      {
        title: "Salary record",
        text: "Add your gross and take-home salary with an effective date, so your balance reflects what you actually receive.",
      },
      {
        title: "Your account",
        text: "Update your name and email, change your password with your current password, and sign out whenever you like.",
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Features", item: absoluteUrl("/features") },
          ],
        }}
      />
      <PageHero
        eyebrow="Features"
        title="Everything you need to track spending and stay on budget"
        lead="SpendWise keeps your expenses, budgets, and insights in one place, with a layout that works on a phone or a laptop."
      />

      {groups.map((group, index) => (
        <Section key={group.id} id={group.id} title={group.title} intro={group.intro} tone={index % 2 === 0 ? "white" : "light"}>
          <div className="grid gap-6 md:grid-cols-2">
            {group.items.map((item) => (
              <FeatureCard key={item.title} icon="✓" title={item.title}>
                {item.text}
              </FeatureCard>
            ))}
          </div>
        </Section>
      ))}

      <CallToAction
        title="Try every feature for yourself"
        text="Set up your first budget and log a few expenses. The picture becomes clear within a single month."
      />
    </>
  );
}
