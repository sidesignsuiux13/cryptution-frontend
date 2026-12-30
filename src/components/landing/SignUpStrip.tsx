import { ArrowRight } from "@/components/icons";

const BITDELTA_REGISTER_URL = "https://seekho.cryptution.com/register";

export function SignUpStrip() {
  return (
    <section className="section-tone-white border-t border-border">
      <div className="page-gutters flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center sm:gap-8">
        <div className="max-w-xl">
          <p className="font-display text-xl font-normal tracking-tight text-foreground sm:text-2xl">
          Ready to Begin Your Journey?
          </p>
          {/* <p className="mt-2 text-sm font-normal leading-relaxed text-muted-foreground sm:text-base">
            Create your BitDelta India account to practise in simulation, access markets, and continue
            your CrypTution journey with real platform access.
          </p> */}
        </div>
        <a
          href={BITDELTA_REGISTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary hover:btn-primary-hover inline-flex shrink-0 items-center gap-2 text-sm"
        >
          Sign Up <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
