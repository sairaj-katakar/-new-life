
export type FAQCategory =
  | "General"
  | "Loans"
  | "Platforms"
  | "Financial Management";

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
}

export const faqCategories = [
  "All",
  "General",
  "Loans",
  "Platforms",
  "Financial Management",
] as const;

export type FAQFilter =
  (typeof faqCategories)[number];

export const faqs: FAQItem[] = [
  {
    id: "what-is-new-life",
    category: "General",
    question: "What is New Life?",
    answer:
      "New Life is a centralized group financial management platform designed to bring group administration, loan management, financial transactions, reports, ledgers and other financial activities together through one digital ecosystem.",
  },
  {
    id: "group-capacity",
    category: "General",
    question:
      "How many groups is New Life designed to manage?",
    answer:
      "New Life is designed for centralized administration of 1,000+ groups. This represents the intended platform capacity rather than the number of currently registered groups.",
  },
  {
    id: "multiple-groups",
    category: "General",
    question:
      "Can multiple groups be managed through one platform?",
    answer:
      "Yes. Centralized multi-group management is one of the core capabilities of New Life, bringing group-related administration and financial activities together.",
  },
  {
    id: "loan-types",
    category: "Loans",
    question:
      "Which types of loans does New Life support?",
    answer:
      "New Life supports the management and issuance of Sanga Loans and Bank Loans through its financial management ecosystem.",
  },
  {
    id: "loan-issuance",
    category: "Loans",
    question:
      "Can loans be issued through both platforms?",
    answer:
      "Yes. Both the Web Admin Panel and Mobile Application are designed to support the management and issuance of Sanga Loans and Bank Loans.",
  },
  {
    id: "available-platforms",
    category: "Platforms",
    question:
      "Does New Life provide web and mobile platforms?",
    answer:
      "Yes. New Life includes a Web Admin Panel and a Mobile Application, designed to support centralized group financial management.",
  },
  {
    id: "web-admin",
    category: "Platforms",
    question:
      "What can be managed through the Web Admin Panel?",
    answer:
      "The Web Admin Panel is designed to manage multiple groups, loans, financial transactions, reports, ledgers, donations, scholarships, certificates and profit-sharing activities.",
  },
  {
    id: "mobile-application",
    category: "Platforms",
    question:
      "What is the purpose of the Mobile Application?",
    answer:
      "The Mobile Application provides a mobile interface for group financial management, including Sanga Loans, Bank Loans and other financial administration capabilities.",
  },
  {
    id: "financial-transactions",
    category: "Financial Management",
    question:
      "Can New Life manage group financial transactions?",
    answer:
      "Yes. Financial transaction management and maintaining organized financial records are included in the platform's financial capabilities.",
  },
  {
    id: "reports-ledgers",
    category: "Financial Management",
    question:
      "Does New Life support financial reports and ledgers?",
    answer:
      "Yes. New Life includes financial reporting and digital ledger management to support organized group financial administration.",
  },
  {
    id: "donations-scholarships",
    category: "Financial Management",
    question:
      "Can New Life manage donations, scholarships and certificates?",
    answer:
      "Yes. Donation management, scholarship management and group-related certificate management are included in the platform's administrative capabilities.",
  },
  {
    id: "profit-sharing",
    category: "Financial Management",
    question:
      "Does New Life support profit-sharing calculations and distribution?",
    answer:
      "Yes. New Life includes profit-sharing calculation and distribution management as part of its centralized group financial management capabilities.",
  },
];
