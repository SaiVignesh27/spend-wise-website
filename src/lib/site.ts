
export const site = {
  name: "SpendWise",
  tagline: "Your money, clearly.",
  description:
    "SpendWise is a personal finance app to log expenses, set monthly budgets, and see exactly where your money goes, in Indian rupees.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  downloadUrl: process.env.NEXT_PUBLIC_APP_DOWNLOAD_URL ?? "/faq#get-the-app",
  locale: "en_IN",
  currency: "INR",
};

export const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/why-spendwise", label: "Why SpendWise" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
] as const;

export function absoluteUrl(path: string): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
