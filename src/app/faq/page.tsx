import type { Metadata } from "next";
import { CallToAction, PageHero, Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ: common questions about SpendWise",
  description:
    "Answers to common questions about SpendWise: creating an account, tracking UPI payments, setting budgets and alerts, currency, and privacy.",
  alternates: { canonical: "/faq" },
  openGraph: { url: absoluteUrl("/faq") },
};

const faqs = [
  {
    q: "Is SpendWise free?",
    a: "SpendWise is free to start. Creating an account and tracking your expenses, budgets, and insights does not require a payment.",
  },
  {
    q: "What currency does it use?",
    a: "SpendWise shows all amounts in Indian rupees (₹).",
  },
  {
    q: "How do I create an account?",
    a: "Open the app, choose Create an account, enter your name, email, and a password, and you are signed in straight away. The password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a special character.",
  },
  {
    q: "Can I track UPI payments by app?",
    a: "Yes. When you choose UPI as the payment method, you can select the app you paid with, such as Google Pay, PhonePe, Paytm, BHIM, Amazon Pay, or another app. You can then filter your expenses and insights by UPI app.",
  },
  {
    q: "How do budget alerts work?",
    a: "Set an overall or category budget for the month and choose the percentage at which it should warn you, from 25% up to 100%, or enter your own. When spending reaches that level, you receive a notification.",
  },
  {
    q: "What is the duplicate warning?",
    a: "Before saving an expense, SpendWise checks for one that looks the same. If it finds a match, it asks you to confirm before saving it again, so a payment is not recorded twice by accident.",
  },
  {
    q: "Can I see only the last few days or a particular month?",
    a: "Yes. The expense list has date filters for all dates, the last 7 days, this month, the last 30 days, or a custom range you pick from a calendar.",
  },
  {
    q: "How is my balance calculated?",
    a: "The balance on the home screen uses your latest salary record, effective from its date. It subtracts this month's spending from your take-home income, so keep your salary record up to date.",
  },
  {
    q: "What happens to my data if I sign out?",
    a: "Signing out clears the session on that device. Your expenses, budgets, and salary stay in your account, and you can sign back in to see them.",
  },
  {
    q: "Can I change my name, email, or password?",
    a: "Yes. Update your name and email from your profile. To change your password, enter your current password and then the new one.",
  },
  {
    q: "Does it work on a computer?",
    a: "Yes. SpendWise runs on Android phones and in a web browser, so you can use the same account on either.",
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        lead={`Quick answers about ${site.name}: accounts, payments, budgets, and how it all works together.`}
      />

      <Section>
        <dl className="mx-auto max-w-3xl divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white">
          {faqs.map((item) => (
            <div key={item.q} className="p-6">
              <dt className="text-lg font-bold text-[#101828]">{item.q}</dt>
              <dd className="mt-2 leading-relaxed text-[#3E4A5C]">{item.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <section id="get-the-app" className="mx-auto max-w-3xl px-5 pb-4">
        <h2 className="text-2xl font-extrabold text-[#101828]">Getting the app</h2>
        <p className="mt-3 text-[#3E4A5C]">
          Install SpendWise on your Android phone, or open it in a web browser. Download links will appear here once the app is published.
        </p>
      </section>

      <CallToAction title="Still have a question?" text="Explore the feature guide for a full picture of what SpendWise can do." />
    </>
  );
}
