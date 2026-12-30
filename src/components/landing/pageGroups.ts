export const pageGroups = [
  {
    title: "Learn",
    links: [
      { label: "LMS", to: "/lms" },
      { label: "CryptoPedia", to: "/cryptopedia" },
      { label: "AI Learning", to: "/ai-learning" },
      { label: "Market Intelligence", to: "/market-intelligence" },
    ],
  },
  {
    title: "Programmes",
    links: [
      { label: "Learning Tracks", to: "/learning-tracks" },
      { label: "Campus Programme", to: "/campus-programme" },
      { label: "For Professionals", to: "/for-professionals" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", to: "/" },
      { label: "About CrypTution", to: "/about" },
      { label: "Community", to: "/community" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Disclaimer", to: "/legal/disclaimer" },
      { label: "Privacy Policy", to: "/legal/privacy" },
      {
        label: "Refund & Cancellation Policy",
        to: "/legal/refund-cancellation",
      },
      { label: "Terms & Conditions", to: "/legal/terms" },
    ],
  },
] as const;
