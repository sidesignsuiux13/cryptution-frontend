import marketImage from "@/assets/trader image.png";
import professionalImage from "@/assets/invst image.png";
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
    label: "LEARNING TRACKS",
    title: "Build your crypto foundations",
    subtitle:
      "Certified programmes for investors, advisors and traders. Study at your own pace and earn your certificate only once you pass the exam.",
    cta: "Explore learning tracks",
    href: "#certification-levels",
    image: lmsImage,
    objectPosition: "center center",
  },
  {
    id: "simulation-engine",
    label: "SIMULATION",
    title: "Practice before you trade",
    subtitle:
      "Test your decisions in simulated markets and learn from the results, without putting real money at risk.",
    cta: "See how it works",
    href: "#framework",
    image: simulatorImage,
    objectPosition: "right center",
  },
  {
    id: "real-markets",
    label: "REAL MARKETS",
    title: "Ready? Now do it for real",
    subtitle:
      "Once you are certified, step into live markets with our exchange partner, BitDelta India, and keep learning alongside a closed community of fellow learners.",
    cta: "Start your journey",
    href: "https://seekho.cryptution.com/register",
    image: marketImage,
    objectPosition: "center center",
  },
  {
    id: "cryptopedia",
    label: "CRYPTOPEDIA",
    title: "A little crypto learning goes a long way",
    subtitle:
      "Short, certified courses on one subject at a time, from Bitcoin basics to crypto tax in India. Finish one in about 90 minutes.",
    cta: "Browse CryptoPedia",
    href: "/cryptopedia",
    image: cryptoPediaImage,
    objectPosition: "72% center",
  },
  {
    id: "campus-programme",
    label: "CAMPUS PROGRAMME",
    title: "Your students are already investing. Who taught them?",
    subtitle:
      "Industry-led VDA education for colleges and universities, taught live by people who work in the markets.",
    cta: "Partner with us",
    href: "/campus-programme",
    image: centreOfExcellenceImage,
    objectPosition: "32% center",
  },
  {
    id: "professionals",
    label: "FOR PROFESSIONALS",
    title: "Your clients are asking about crypto. Are you ready?",
    subtitle:
      "Certification for wealth advisors, distributors and finance professionals who want to answer client questions on digital assets with confidence.",
    cta: "Explore professional programmes",
    href: "/for-professionals",
    image: professionalImage,
    objectPosition: "center center",
  },
  {
    id: "knowledge-partner-network",
    label: "KNOWLEDGE PARTNER NETWORK",
    title: "Learn from people in the field",
    subtitle:
      "Educators and market practitioners who bring classroom rigour and real market experience to every session.",
    cta: "Meet the network",
    href: "#community",
    image: knowledgePartnerImage,
    objectPosition: "72% center",
  },
  {
    id: "webinars",
    label: "WEBINARS",
    title: "Bring your questions to the experts",
    subtitle:
      "Live sessions on digital asset topics and market developments, where you can put your questions to people who work in the markets.",
    cta: "See upcoming sessions",
    href: "#community",
    image: webinarImage,
    objectPosition: "72% center",
  },
];
