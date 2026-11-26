import type { Metadata } from "next"
import Image from "next/image"
import { FileX, Gift, Instagram, ShieldCheck, Smartphone } from "lucide-react"
import { AboutSection, type AboutPoint } from "@/components/about-section"
import { FrenchLeadForm } from "@/components/francuski/french-lead-form"
import { TeamSection, type Tutor } from "@/components/team-section"
import { TrialCtaButton } from "@/components/trial-cta-button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Francuski bez stresu — Aga od Języków",
  description:
    "Lekcje francuskiego online od zera lub po pierwszych krokach. Bez stresu, bez długich umów i bez ryzyka. Zacznij od bezpłatnej lekcji próbnej!",
}

const AUDIENCES = [
  {
    title: "Chcesz rozpocząć przygodę z francuskim?",
    description:
      "Nigdy nie było Ci po drodze z francuskim, ale marzysz, żeby w końcu zacząć? Powstrzymuje Cię myśl, czy poradzisz sobie z wymową, i boisz się, że szybko się zrazisz? Potrzebujesz bezpiecznego startu od zupełnych podstaw – bez szkolnej presji i oceniania.",
    color: "primary" as const,
  },
  {
    title: "Masz już pierwsze kroki za sobą?",
    description:
      "Znasz już podstawy, rozumiesz pojedyncze zwroty, ale brakuje Ci pewności, żeby swobodnie układać zdania i rozmawiać? Pomożemy Ci uporządkować wiedzę, przełamać blokadę i wskoczyć na wyższy poziom.",
    color: "secondary" as const,
  },
]

const ABOUT_INTRO =
  "Od 10 lat pomagam ludziom ruszyć z miejsca i zacząć swobodnie mówić w języku obcym. Przez ten czas pracowałam w różnych środowiskach i widziałam już chyba każdy rodzaj językowej blokady."

const ABOUT_POINTS_HEADING = "Dlaczego robimy to inaczej niż tradycyjne szkoły? Bo doskonale wiemy, co czujesz:"

const ABOUT_POINTS: AboutPoint[] = [
  {
    title: "Obawiasz się, jak poradzisz sobie z francuską wymową?",
    description:
      "Boisz się, że połamiesz sobie język, źle coś przeczytasz i przez to szybko się zrazisz albo zniechęcisz już na samym starcie.",
    color: "primary",
  },
  {
    title: "Wiesz, co chcesz powiedzieć, ale milczysz?",
    description:
      "Znasz słowa, układasz zdanie w głowie, ale w ostatniej chwili się wycofujesz, bo paraliżuje Cię stres i strach przed oceną.",
    color: "secondary",
  },
  {
    title: "Masz dość szkolnego podejścia?",
    description: "Masz poczucie, że w tradycyjnych szkołach zawsze ktoś tylko czyhał na Twoje potknięcie.",
    color: "primary",
  },
]

const ABOUT_CLOSING =
  "Udowodnimy Ci, że na to wszystko jest rada. Razem z moim zespołem tworzymy spokojną, przyjazną i ciepłą atmosferę, dzięki której bez zbędnej presji oswoisz wymowę i krok po kroku poznasz język Moliera. Nasze lekcje próbne są po to, żebyś w 100% bezpiecznych warunkach przekonała się, że francuski może być czystą przyjemnością, a nie egzaminem."

const TEAM_HEADING = "Poznaj mój zespół – dzięki niemu polubisz francuski"

const TEAM_INTRO =
  "Nie działam sama! Stworzyłam zespół wyjątkowych lektorek, które dzielą moją filozofię pracy. To nie są surowi nauczyciele z czerwonym długopisem. To empatyczne partnerki w rozmowie, które wiedzą, jak stworzyć bezstresową atmosferę i pomóc Ci otworzyć się na język."

// Add `photo: "/images/francuski/tutors/<name>.jpg"` once the photos arrive;
// the cards switch to the photo layout automatically.
const TUTORS: Tutor[] = [
  {
    name: "Basia",
    bio: "Absolwentka psychologii i kulturoznawstwa na Uniwersytecie Warszawskim, obecnie studentka malarstwa w Hamburgu. Francuski towarzyszy jej od lat – ukończyła klasę dwujęzyczną, zdała maturę dwujęzyczną oraz certyfikat DELF B2, jest finalistką olimpiady z języka francuskiego i studiowała psychologię na paryskim Uniwersytecie Paris-Nanterre. Jako miłośniczka sztuki, literatury i kina traktuje język jako pomost do odkrywania świata, a dzięki wykształceniu psychologicznemu tworzy na zajęciach przestrzeń pełną empatii, ciekawości i pełnej wyrozumiałości.",
  },
  {
    name: "Emilia",
    bio: "Studentka medycyny i absolwentka klasy dwujęzycznej z językiem francuskim. Swoje umiejętności szlifuje w praktyce – regularnie podróżuje do Francji i odbywa tam praktyki zawodowe, dzięki czemu doskonale zna żywy, codzienny język. Łączy świetne przygotowanie merytoryczne z otwartością i spokojem, pokazując, że w nauce i rozmowie najważniejsza jest komunikacja i odwaga, a nie perfekcyjna gramatyka.",
  },
]

const REVIEWS = [
  {
    image: "/images/francuski/reviews/opinia-emilia-1.png",
    alt: "Opinia kursantki zadowolonej z lekcji francuskiego z Emilią",
    width: 1170,
    height: 489,
  },
  {
    image: "/images/francuski/reviews/opinia-emilia-2.png",
    alt: "Opinia kursantki: Pani Emilia jest super!",
    width: 1143,
    height: 221,
  },
] as const

const RULES = [
  {
    title: "Umowa? Brak!",
    description:
      "Nie wiążesz się żadnymi długoterminowymi kontraktami na semestr czy rok. Obowiązuje prosty regulamin, a współpracę możesz zakończyć w każdym momencie.",
    icon: FileX,
    color: "primary" as const,
  },
  {
    title: "Płatność BLIK-iem",
    description:
      "Płacisz wygodnie za pojedyncze zajęcia na 24 godziny przed ich planowanym terminem. Żadnych opłat z góry za cały miesiąc.",
    icon: Smartphone,
    color: "secondary" as const,
  },
  {
    title: "Lekcja próbna 0 zł",
    description:
      "Pierwsze spotkanie jest w 100% bezpłatne i niezobowiązujące. Służy do tego, żeby się poznać, dobrać idealną lektorkę i stworzyć plan działania.",
    icon: Gift,
    color: "primary" as const,
  },
  {
    title: "Brak ukrytych kosztów",
    description:
      "Wszystko jest jasne od początku. Nie ma opłat wpisowych, opłat za materiały czy kar za rezygnację.",
    icon: ShieldCheck,
    color: "secondary" as const,
  },
]

export default function FrenchLandingPage() {
  return (
    <main className="min-h-screen overflow-x-clip french-theme">
      {/* SEKCJA 1: HERO */}
      <section className="relative min-h-screen bg-background grid-pattern overflow-hidden flex items-center">
        <div className="dynamic-shape dynamic-shape-1" />
        <div className="dynamic-shape dynamic-shape-2" />

        <div className="container mx-auto px-4 py-10 lg:py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="min-w-0 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                <span className="flag-france inline-block w-5 h-3.5 rounded-sm shadow-sm" aria-hidden="true" />
                Aga od języków
              </span>

              <div className="relative min-w-0">
                <div className="absolute -top-4 -left-6 w-32 h-16 border-3 border-primary rounded-full transform -rotate-6 opacity-40" />
                <h1 className="relative font-serif font-bold leading-tight text-foreground break-words text-[clamp(1.35rem,1.05rem+2.2vw,3rem)]">
                  Chcesz zacząć przygodę z francuskim albo{" "}
                  <span className="text-primary">ruszyć dalej po pierwszych krokach?</span>
                </h1>
              </div>

              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed text-pretty">
                Ucz się i mów na własnych warunkach. Bez stresu, bez podpisywania długich umów i bez ryzyka. Zacznij od
                bezpłatnej, luźnej lekcji próbnej.
              </p>

              <div className="flex flex-row items-center gap-4">
                <TrialCtaButton className="whitespace-normal h-auto min-h-12 text-center px-5 py-4 sm:px-8 sm:py-6" />
                <a
                  href="https://instagram.com/aga_od_jezykow"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="relative w-full min-w-0 max-w-[240px] sm:max-w-[260px] lg:max-w-[300px] mx-auto lg:mx-0">
              <div className="absolute -top-6 -right-6 w-40 h-20 border-4 border-primary rounded-full transform rotate-12 opacity-30 bg-gradient-to-br from-primary/10 to-secondary/10" />
              <div className="absolute -bottom-3 -left-3 w-20 h-20 border-3 border-secondary rounded-full transform -rotate-45 opacity-40 bg-gradient-to-tl from-secondary/10 to-primary/10" />
              <div className="relative z-10 bg-card rounded-2xl p-3 lg:p-4 shadow-2xl border border-border/50">
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/francuski/hero-aga-blue.jpg"
                    alt="Aga - założycielka szkoły"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 240px, 300px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEKCJA 2: DLA KOGO */}
      <section className="py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 lg:mb-16">
            <div className="relative inline-block max-w-full">
              <div className="absolute -top-3 -right-2 sm:-right-8 w-28 h-14 border-3 border-secondary rounded-full transform rotate-12 opacity-50 pointer-events-none" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground text-balance break-words">
                Nieważne, w którym punkcie jesteś – dopasujemy się do Ciebie
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {AUDIENCES.map((item, index) => (
              <Card key={item.title} className="bg-card border-0 shadow-lg h-full min-w-0">
                <CardContent className="p-6 sm:p-8 space-y-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center",
                      item.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
                    )}
                  >
                    <span
                      className={cn(
                        "text-2xl font-bold",
                        item.color === "primary" ? "text-primary" : "text-secondary"
                      )}
                    >
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground break-words">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SEKCJA 3: O MNIE */}
      <AboutSection
        intro={ABOUT_INTRO}
        pointsHeading={ABOUT_POINTS_HEADING}
        points={ABOUT_POINTS}
        closing={ABOUT_CLOSING}
        imagePriority={false}
        imageAlt="Aga - założycielka szkoły"
      />

      {/* SEKCJA 4: ZESPÓŁ */}
      <TeamSection heading={TEAM_HEADING} intro={TEAM_INTRO} tutors={TUTORS} />

      {/* SEKCJA 5: OPINIE */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background grid-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 lg:mb-16">
            <div className="relative inline-block max-w-full">
              <div className="absolute -top-2 -left-2 sm:-left-6 w-24 h-12 border-3 border-secondary rounded-full transform -rotate-12 opacity-50 pointer-events-none" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground text-balance break-words">
                Zobacz, jak inni przełamali swoją blokadę:
              </h2>
            </div>
          </div>

          <div className="max-w-2xl mx-auto grid grid-cols-1 gap-6">
            {REVIEWS.map((review) => (
              <Card key={review.image} className="bg-card border-0 shadow-lg overflow-hidden">
                <CardContent className="p-3 sm:p-4">
                  <div className="relative w-full rounded-lg overflow-hidden bg-background/80">
                    <Image
                      src={review.image}
                      alt={review.alt}
                      width={review.width}
                      height={review.height}
                      loading="lazy"
                      sizes="(max-width: 672px) 92vw, 640px"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SEKCJA 6: ZASADY */}
      <section className="py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 lg:mb-16">
            <div className="relative inline-block max-w-full">
              <div className="absolute -top-3 -right-2 sm:-right-8 w-28 h-14 border-3 border-primary rounded-full transform rotate-12 opacity-50 pointer-events-none" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground text-balance break-words">
                Zero haczyków. 100% transparentności.
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {RULES.map((rule) => {
              const Icon = rule.icon
              return (
                <Card key={rule.title} className="bg-card border-0 shadow-lg h-full min-w-0">
                  <CardContent className="p-6 sm:p-8 flex items-start gap-4 sm:gap-5">
                    <div
                      className={cn(
                        "w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0",
                        rule.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
                      )}
                    >
                      <Icon className={cn("w-7 h-7", rule.color === "primary" ? "text-primary" : "text-secondary")} />
                    </div>
                    <div className="space-y-2 min-w-0">
                      <h3 className="font-serif text-xl font-bold text-foreground break-words">{rule.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{rule.description}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* SEKCJA 7: FORMULARZ */}
      <section id="formularz" className="py-12 sm:py-16 lg:py-24 bg-background grid-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="relative inline-block max-w-3xl">
              <div className="absolute -top-3 -right-2 sm:-right-8 w-28 h-14 border-3 border-primary rounded-full transform rotate-12 opacity-50 pointer-events-none" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground text-balance break-words">
                Zrób pierwszy krok. Umów się na darmową lekcję próbną.
              </h2>
            </div>
          </div>
          <FrenchLeadForm />
        </div>
      </section>
    </main>
  )
}
