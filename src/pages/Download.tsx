import { useMemo } from "react";
import { BadgeCheck, CreditCard, FileSignature, ShieldCheck } from "lucide-react";
import { PageMeta } from "@/components/layout/PageMeta";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

// Official badge artwork: Apple "Download on the App Store" (US-UK, black) from developer.apple.com,
// Google "Get it on Google Play" (en) from play.google.com/intl/en_gb/badges, with its transparent margin trimmed.
// Do not recolour, redraw or stretch them.

type Platform = "ios" | "android" | "other";

function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "other";
  const ua = navigator.userAgent || "";
  const isIPadOS = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua) || isIPadOS) return "ios";
  return "other";
}

function AppStoreBadge({ className }: { className?: string }) {
  return (
    <a href={APP_STORE_URL} className={cn("inline-block focus-ring rounded-[10px]", className)} aria-label="Download on the App Store">
      <img src="/download/app-store-badge.svg" alt="Download on the App Store" className="h-[54px] w-auto" />
    </a>
  );
}

function GooglePlayBadge({ className }: { className?: string }) {
  return (
    <a href={PLAY_STORE_URL} className={cn("inline-block focus-ring rounded-[10px]", className)} aria-label="Get it on Google Play">
      <img src="/download/google-play-badge.png" alt="Get it on Google Play" className="h-[54px] w-auto" />
    </a>
  );
}

function OfficialBadges({ platform, className }: { platform: Platform; className?: string }) {
  const apple = <AppStoreBadge key="apple" />;
  const google = <GooglePlayBadge key="google" />;
  return (
    <div className={cn("flex flex-wrap items-center gap-4", className)}>
      {platform === "android" ? [google, apple] : [apple, google]}
    </div>
  );
}

// Same trust mark as the app's TrustBadge: dark pill, thin border, green shield-and-tick (#4ade80 on dark).
function TrustRow({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap justify-center gap-2", className)}>
      {["Trusted", "Verified", "Safe"].map((t) => (
        <li
          key={t}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-[#111] px-3.5 text-sm font-medium text-white"
        >
          <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-[#4ade80]" strokeWidth={2} />
          {t}
        </li>
      ))}
    </ul>
  );
}

function Phone({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-[2.75rem] border border-white/15 bg-black p-[10px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <img src={src} alt={alt} className="block w-full rounded-[2.2rem]" loading="eager" />
    </div>
  );
}

const STEPS = [
  {
    n: "1",
    title: "Download HOZGO",
    text: "Available on the App Store and Google Play. Create your account in the app.",
    img: "/download/screen-home.jpg",
    alt: "HOZGO app welcome screen",
  },
  {
    n: "2",
    title: "Get a price",
    text: "Tell us about the journey, from and to, the date and how many horses.",
    img: "/download/screen-price.jpg",
    alt: "HOZGO app Get a price screen",
  },
  {
    n: "3",
    title: "Book with confidence",
    text: "Your job goes only to HOZGO Approved transporters, with clear updates from booking to delivery.",
    img: "/download/screen-how.jpg",
    alt: "HOZGO app How HOZGO Works screen",
  },
];

const FEATURES = [
  {
    icon: BadgeCheck,
    title: "HOZGO APPROVED",
    text: "Every transporter's documents are checked and their legal compliance verified before they see a job.",
  },
  {
    icon: CreditCard,
    title: "HELD, NOT CHARGED",
    text: "Your card is held at booking and charged on the day of the trip.",
  },
  {
    icon: FileSignature,
    title: "CONTRACT IN THE APP",
    text: "Every job is signed in the app before your horse travels.",
  },
  {
    icon: ShieldCheck,
    title: "TRUSTED. VERIFIED. SAFE.",
    text: "Messages, documents and booking updates kept together in one place.",
  },
];

export default function Download() {
  const platform = useMemo(detectPlatform, []);

  return (
    <>
      <PageMeta
        title="Download the HOZGO app"
        description="Horse transport you can trust. Download HOZGO on the App Store and Google Play."
      />

      <section className="overflow-hidden bg-black text-white">
        <Container className="flex flex-col items-center py-14 text-center sm:py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/60">GET THE APP</p>
          <h1 className="max-w-3xl text-4xl leading-tight sm:text-5xl lg:text-6xl">Horse transport you can trust.</h1>
          <p className="mt-5 max-w-xl text-base text-white/80 sm:text-lg">
            Request a quote, compare offers from verified transporters and pay securely, all in the HOZGO app.
          </p>
          <TrustRow className="mt-6" />
          <OfficialBadges platform={platform} className="mt-8 justify-center" />

          <div className="relative mt-14 flex w-full max-w-[640px] items-end justify-center gap-4 sm:gap-6">
            <Phone
              src="/download/screen-price.jpg"
              alt="HOZGO app Get a price screen"
              className="hidden w-[30%] translate-y-6 -rotate-[5deg] opacity-90 sm:block"
            />
            <Phone src="/download/screen-home.jpg" alt="HOZGO app welcome screen" className="relative z-10 w-[64%] sm:w-[36%]" />
            <Phone
              src="/download/screen-how.jpg"
              alt="HOZGO app How HOZGO Works screen"
              className="hidden w-[30%] translate-y-6 rotate-[5deg] opacity-90 sm:block"
            />
          </div>
        </Container>
      </section>

      <Section center eyebrow="HOW IT WORKS" title="From download to booked in three steps.">
        <div className="grid gap-10 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="flex flex-col items-center text-center">
              <Phone src={s.img} alt={s.alt} className="w-full max-w-[240px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]" />
              <div className="mt-6 flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                {s.n}
              </div>
              <h3 className="mt-3 text-xl">{s.title}</h3>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section center muted eyebrow="WHY HOZGO" title="Built by two working transporters.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card-premium flex flex-col items-center p-6 text-center">
              <Icon className="h-6 w-6" aria-hidden="true" />
              <h3 className="mt-4 text-sm font-semibold tracking-widest">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-black text-white">
        <Container className="flex flex-col items-center py-16 text-center sm:py-20">
          <img src="/brand/logo-white.png" alt="HOZGO" className="h-12 w-auto" />
          <h2 className="mt-6 text-3xl sm:text-4xl">Download HOZGO today.</h2>
          <p className="mt-3 text-white/70">Available on iPhone and Android.</p>
          <OfficialBadges platform={platform} className="mt-8 justify-center" />
        </Container>
      </section>
    </>
  );
}
