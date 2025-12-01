import { FAQData } from "@/app/types/faqtypes";

export const faqData: FAQData = {
  title: "You Asked,",
  subtitle: "We Answered",
  items: [
    {
      id: "faq-1",
      question: "Is Gravatar really free?",
      answer:
        "Yes, Gravatar profiles are completely free for individual users. We're committed to providing a valuable and open service for the web.",
    },
    {
      id: "faq-2",
      question: "Can I use a custom domain?",
      answer:
        "Yes, you can use a custom domain with Gravatar. This feature is available for premium accounts and allows you to personalize your profile URL.",
    },
    {
      id: "faq-3",
      question: "How does Gravatar compare with other link-in-bio services?",
      answer:
        "Gravatar offers unique integration with millions of websites and services, providing a globally recognized profile that follows you across the web.",
    },
    {
      id: "faq-4",
      question: "Can I have multiple Gravatars?",
      answer:
        "You can create multiple Gravatar profiles by using different email addresses for each one. Each email address is associated with a unique Gravatar.",
    },
    {
      id: "faq-5",
      question: "Who owns Gravatar?",
      answer:
        "Gravatar is owned and operated by Automattic, the company behind WordPress.com, WooCommerce, and many other popular web services.",
    },
  ],
};
