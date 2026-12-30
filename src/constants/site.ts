
export const siteConfig = {
  name: "New Life",

  title: "New Life | Group Financial Management Platform",

  description:
    "New Life is a centralized group financial management platform designed to simplify group administration, Sanga Loans, Bank Loans, financial transactions, reports, ledgers, donations, scholarships, certificates and profit sharing.",

  url: process.env.NEXT_PUBLIC_SITE_URL || "",

  locale: "en_IN",

  contact: {
    email: "sairajkatkar2005@gmail.com",
    phone: "+91 70832 32531",
    phoneLink: "+917083232531",
    whatsapp: "917083232531",
    location: "Bengaluru, Karnataka, India",
    country: "India",
  },

  platform: {
    groupCapacity: 1000,
    platformCount: 2,
    loanTypes: 2,
  },

  keywords: [
    "New Life",
    "Group Financial Management",
    "Group Management Software",
    "Sanga Loans",
    "Bank Loans",
    "Financial Management Platform",
    "Financial Transactions",
    "Reports and Ledgers",
    "Profit Sharing",
    "Donation Management",
    "Scholarship Management",
    "Web Admin Panel",
    "Mobile Application",
  ],
} as const;

export const publicRoutes = [
  "/",
  "/about",
  "/features",
  "/web-admin",
  "/mobile-app",
  "/how-it-works",
  "/benefits",
  "/contact",
] as const;

export function getSiteUrl(): URL | undefined {
  try {
    const url = new URL(siteConfig.url);

    if (
      url.protocol !== "https:" &&
      url.protocol !== "http:"
    ) {
      return undefined;
    }

    return url;
  } catch {
    return undefined;
  }
}
