import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import aiChatbotImg from "@/assets/AI Chatbot.png";
import { aiFeatures } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

export function IntelligenceRobot() {
  return (
    <section
      id="ai-learning"
      className="section-tone-1 relative overflow-hidden"
    >
      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="flex flex-col">
            <Reveal>
              <SectionBadge>AI Learning</SectionBadge>
              <SplitHeading
                className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
              >
                A personal coach for{" "}
                <span style={{ color: "#4A9FFF" }}>your learning</span>, not a
                chatbot.
              </SplitHeading>
              <div className="mt-6 space-y-5">
                {aiFeatures.homeIntro.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-base font-normal leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative w-full">
            <div
              className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:ml-auto lg:max-w-[480px]"
              style={{ perspective: "1200px" }}
            >
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 -z-10 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl"
              />
              <motion.div
                animate={{
                  y: [0, -16, 0],
                  rotateX: [5, -5, 5],
                  rotateY: [-8, 8, -8],
                }}
                transition={{
                  duration: 5.5,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <img
                  src={aiChatbotImg}
                  alt="CrypTution AI learning assistant"
                  className="h-auto w-full object-contain drop-shadow-[0_28px_56px_rgba(74,159,255,0.35)]"
                />
              </motion.div>
            </div>
          </Reveal>
        </div>
        <h3 className="mt-12 text-3xl">What it does for you</h3>
        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {aiFeatures.home.map(([title, text]) => (
            <li
              key={title}
              className="glass-card p-6 leading-relaxed text-muted-foreground"
            >
              <strong className="text-foreground">{title}</strong> {text}
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-2xl">What it will never do</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          {aiFeatures.boundary}
        </p>
        <h3 className="mt-10 text-2xl">Learn smarter from day one</h3>
        <div className="mt-5 flex flex-wrap items-center gap-6">
          <a
            className="btn-primary"
            href="https://seekho.cryptution.com/register"
          >
            Register Now
          </a>
          <Link
            to="/ai-learning"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-foreground"
          >
            Explore AI Learning <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
