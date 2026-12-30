
import {
  Monitor,
  Smartphone,
  Users,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export const enquiryTypes = [
  "General Enquiry",
  "Web Admin Panel",
  "Mobile Application",
  "Group Management",
  "Financial Management",
  "Product Demonstration",
  "Technical Support",
  "Other",
];

export const contactCategories = [
  {
    id: "web-admin",
    title: "Web Admin Enquiries",
    description:
      "Discover centralized administration tools for managing groups, loans and financial activities.",
    icon: Monitor,
    href: "/web-admin",
  },
  {
    id: "mobile-app",
    title: "Mobile App Enquiries",
    description:
      "Explore the New Life mobile application and its connected financial management capabilities.",
    icon: Smartphone,
    href: "/mobile-app",
  },
  {
    id: "group-management",
    title: "Group Management",
    description:
      "Discover how New Life is designed to support multiple groups through one centralized platform.",
    icon: Users,
    href: "/features",
  },
  {
    id: "general",
    title: "General Enquiries",
    description:
      "Connect with us for product information, platform enquiries and demonstration requests.",
    icon: MessageCircle,
    href: "#contact-form",
  },
];

export const contactDetails = [
  {
    id: "email",
    title: "Email Address",
    value: "sairajkatkar2005@gmail.com",
    href: "mailto:sairajkatkar2005@gmail.com",
    icon: Mail,
  },
  {
    id: "phone",
    title: "Phone Number",
    value: "+91 70832 32531",
    href: "tel:+917083232531",
    icon: Phone,
  },
  {
    id: "address",
    title: "Office Location",
    value: "Bengaluru, Karnataka, India",
    href: "https://www.google.com/maps/search/?api=1&query=Bengaluru%2C+Karnataka%2C+India",
    icon: MapPin,
  },
  {
    id: "enquiries",
    title: "Enquiries",
    value: "Product Information & Platform Support",
    href: "mailto:sairajkatkar2005@gmail.com",
    icon: MessageCircle,
  },
];

export const contactFaqs = [
  {
    id: "about-platform",
    question: "What is the New Life platform?",
    answer:
      "New Life is a centralized group financial management platform designed to simplify group administration, loans, financial transactions, reports, ledgers and profit-sharing activities.",
  },
  {
    id: "available-platforms",
    question: "Which platforms does New Life support?",
    answer:
      "New Life includes a Web Admin Panel and a Mobile Application designed to provide a connected group financial management experience.",
  },
  {
    id: "group-capacity",
    question: "Can New Life manage multiple groups?",
    answer:
      "Yes. New Life is designed to support the centralized management of 1,000+ groups.",
  },
  {
    id: "loan-management",
    question: "Which types of loans does New Life support?",
    answer:
      "New Life supports the issuance and management of Sanga Loans and Bank Loans.",
  },
  {
    id: "product-demo",
    question: "How can I request a product demonstration?",
    answer:
      "You can contact us by email at sairajkatkar2005@gmail.com or call +91 70832 32531 to enquire about a product demonstration.",
  },
  {
    id: "office-location",
    question: "Where is New Life located?",
    answer:
      "The listed office location is Bengaluru, Karnataka, India.",
  },
  {
  id: "contact-submission",
  question: "How can I send an enquiry?",
  answer:
    "Complete the enquiry form and preview your information. Select Open Email Draft to prepare your message in your email application, then review and send it. You can also contact us directly by phone, email or WhatsApp.",
},
];
