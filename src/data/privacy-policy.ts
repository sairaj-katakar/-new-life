
export interface PrivacyPolicySection {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}

export const privacyPolicyDetails = {
  companyName: "New Life",
  lastUpdated: "December 29, 2026",
  effectiveDate: "Pending approval",
  isDraft: true,
  contactEmail: "",
};

export const privacyPolicySections: PrivacyPolicySection[] = [
  
  {
    id: "scope",
    title: "Scope of This Privacy Policy",
    paragraphs: [
      "The proposed scope of this Privacy Policy includes the New Life digital ecosystem and its associated financial management services.",
    ],
    points: [
      "New Life official website.",
      "New Life Web Admin Panel.",
      "New Life Mobile Application.",
      "Associated group financial management services.",
    ],
  },

  {
    id: "information-collection",
    title: "Information We May Collect",
    paragraphs: [
      "Depending on the services used and the actual implementation of the platform, the following categories of information may be processed.",
    ],
    points: [
      "Personal information such as names and contact details.",
      "Account and user profile information.",
      "Group and membership information.",
      "Sanga Loan and Bank Loan information.",
      "Financial transactions, reports and ledger records.",
      "Donation and scholarship-related information.",
      "Certificate and profit-sharing information.",
      "Technical information such as browser and device details.",
    ],
  },

  {
    id: "information-usage",
    title: "How We May Use Information",
    paragraphs: [
      "Information may be processed for purposes associated with providing and managing the New Life platform.",
    ],
    points: [
      "Managing multiple groups and their financial activities.",
      "Supporting Sanga Loan and Bank Loan management.",
      "Maintaining financial transactions and records.",
      "Managing financial reports and digital ledgers.",
      "Supporting donation and scholarship administration.",
      "Managing certificates and profit-sharing activities.",
      "Providing platform-related assistance.",
      "Maintaining and improving platform functionality.",
    ],
  },

  {
    id: "financial-data",
    title: "Financial Data Privacy",
    paragraphs: [
      "New Life is designed to support centralized financial management, including loan administration, financial transactions, reports, ledgers and profit-sharing calculations.",

      "Financial information may contain sensitive personal and organizational details. The final Privacy Policy will describe the verified practices relating to financial data collection, access, processing, storage and disclosure.",

      "Specific financial data protection measures will be included following confirmation from the platform administration.",
    ],
  },

  {
    id: "cookies",
    title: "Cookies and Similar Technologies",
    paragraphs: [
      "Websites and digital applications may use cookies, local storage and similar technologies to support functionality and remember user preferences.",

      "The New Life demonstration website uses local storage to remember the selected light or dark theme.",

      "Details regarding analytics, tracking technologies and additional cookies will be confirmed and included in the final Privacy Policy where applicable.",
    ],
  },

  {
    id: "data-sharing",
    title: "Information Sharing and Disclosure",
    paragraphs: [
      "The approved Privacy Policy will explain whether personal or financial information is shared with third parties, the purposes of such sharing and the applicable conditions.",
    ],
    points: [
      "Authorized platform administrators, where applicable.",
      "Technology and infrastructure service providers.",
      "Relevant authorities when disclosure is legally required.",
      "Other parties where an appropriate legal basis exists.",
    ],
  },

  {
    id: "data-security",
    title: "Data Security",
    paragraphs: [
      "Protecting personal and financial information is an important consideration for a financial management platform.",

      "The final Privacy Policy will describe the technical and organizational security measures actually implemented by New Life.",

      "Specific information regarding encryption, access controls, infrastructure security and other safeguards is subject to verification.",
    ],
  },

  {
    id: "data-retention",
    title: "Data Retention",
    paragraphs: [
      "Information retention requirements may depend on the purpose for which information is processed, operational requirements and applicable legal obligations.",

      "The specific retention periods and procedures for deleting or anonymizing information will be provided in the approved Privacy Policy.",
    ],
  },

  {
    id: "user-rights",
    title: "Your Privacy Rights",
    paragraphs: [
      "Depending on applicable laws and the nature of the information processed, individuals may have certain rights regarding their personal information.",
    ],
    points: [
      "Request access to personal information.",
      "Request correction of inaccurate information.",
      "Request deletion of information where applicable.",
      "Withdraw consent where processing is based on consent.",
      "Raise concerns regarding personal information handling.",
    ],
  },

  {
    id: "third-party-services",
    title: "Third-Party Services",
    paragraphs: [
      "The New Life website or associated platforms may use third-party services for hosting, infrastructure or other operational requirements.",

      "Applicable third-party service providers and their role in processing information will be identified in the final Privacy Policy.",
    ],
  },

  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    paragraphs: [
      "The New Life platform includes scholarship and certificate-related management capabilities.",

      "Any practices involving the personal information of children, including applicable consent requirements and safeguards, will be confirmed before the final Privacy Policy is published.",
    ],
  },

  {
    id: "policy-changes",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "The Privacy Policy may be updated to reflect changes in platform functionality, information-handling practices or applicable legal requirements.",

      "The approved policy will identify its effective date and explain how relevant updates are communicated.",
    ],
  },

  {
    id: "contact-information",
    title: "Contact Information",
    paragraphs: [
      "For questions, concerns or requests regarding privacy and personal information, users should refer to the official privacy contact details provided by New Life.",

      "The official company name, privacy contact email, contact number and registered address will be added following confirmation from the New Life administration.",
    ],
  },
];
