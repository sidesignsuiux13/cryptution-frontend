import lmsImage from "@/assets/LMS 1.png";
import simulatorImage from "@/assets/simulator 1.png";
import knowledgePartnerImage from "@/assets/Knowledge partner network 1.png";
import webinarImage from "@/assets/Webinar 1.png";
import cryptoPediaImage from "@/assets/CryptoPedia 1.png";
import centreOfExcellenceImage from "@/assets/Center of excellece 1.png";

export type HeroSlide = {
  id: string;
  label: string;
  /** Plain title used for accessibility labels. */
  title: string;
  /** Optional explicit line breaks for headings that must keep a fixed layout. */
  titleLines?: string[];
  subtitle: string;
  cta: string;
  href: string;
  image: string;
  /** CSS object-position to keep the focal subject visible. */
  objectPosition: string;
};

export const HERO_SLIDE_DURATION_MS = 4000;
export const HERO_CROSSFADE_MS = 450;

export const heroSlides: HeroSlide[] = [
  {
    id: "lms",
    label: "LMS",
    title: "Build your crypto foundations",
    titleLines: ["Build your", "crypto", "foundations"],
    subtitle:
      "Work through structured lessons on digital assets, blockchain, and risk at your own pace.",
    cta: "Explore learning tracks",
    href: "#certification-levels",
    image: lmsImage,
    objectPosition: "center center",
  },
  {
    id: "simulation-engine",
    label: "Simulation Engine",
    title: "Practise before you trade",
    subtitle:
      "Test your decisions in simulated markets and learn from the outcomes without putting real money at risk.",
    cta: "Explore the learning framework",
    href: "#framework",
    image: simulatorImage,
    objectPosition: "right center",
  },
  {
    id: "knowledge-partner-network",
    label: "Knowledge Partner Network",
    title: "Learn from people in the field",
    subtitle:
      "Connect with educators and industry practitioners who bring academic and market perspectives to digital asset learning.",
    cta: "Explore the community",
    href: "#community",
    image: knowledgePartnerImage,
    objectPosition: "72% center",
  },
  {
    id: "webinars",
    label: "Webinars",
    title: "Bring your questions to the experts",
    subtitle:
      "Explore digital asset topics, discuss market developments, and ask questions in live sessions.",
    cta: "Explore events and webinars",
    href: "#community",
    image: webinarImage,
    objectPosition: "72% center",
  },
  {
    id: "cryptopedia",
    label: "CryptoPedia",
    title: "A little crypto learning goes a long way",
    subtitle:
      "Get to grips with one topic at a time through short, mobile-friendly lessons, including WhatsApp courses.",
    cta: "Ask about short courses",
    href: "#contact",
    image: cryptoPediaImage,
    objectPosition: "72% center",
  },
  {
    id: "centre-of-excellence",
    label: "Centre of Excellence",
    title: "Learn together. Put it into practice.",
    subtitle:
      "Develop practical skills through guided workshops, hands-on exercises, and conversations with peers.",
    cta: "Ask about learning centres",
    href: "#contact",
    image: centreOfExcellenceImage,
    objectPosition: "32% center",
  },
];
