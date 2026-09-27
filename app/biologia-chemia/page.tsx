import type { Metadata } from "next"
import Image from "next/image"
import { BookOpen, FileX, Gift, Smartphone } from "lucide-react"
import { AboutSection, type AboutPoint } from "@/components/about-section"
import { BiologiaChemiaLeadForm } from "@/components/biologia-chemia/biologia-chemia-lead-form"
import { TeamSection, type Tutor } from "@/components/team-section"
import { TrialCtaButton } from "@/components/trial-cta-button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Biologia i chemia na maturę i medycynę — Aga od Języków",
  description:
    "Przygotowanie do matury z biologii i chemii online – strategia, arkusze CKE i pełne zrozumienie materiału. Zacznijcie od darmowej lekcji próbnej.",
}

const PAIN_POINTS = [
  {
    title: "Ogromna konkurencja i presja punktowa?",
    description:
      "Rekrutacja na kierunki lekarskie, stomatologię czy weterynarię to walka o ułamki procentów. Dziecko czuje ogromny stres, wiedząc, że jeden niedopracowany szczegół na maturze może przekreślić jego marzenia?",
    color: "primary" as const,
  },
  {
    title: "Tysiące stron teorii zamiast klucza CKE?",
    description:
      "Biologia i chemia kojarzą się z bezsensownym kuciem definicji. Tymczasem matura sprawdza sprawne formułowanie odpowiedzi pod klucz CKE oraz logiczne łączenie faktów, a nie wyklepaną z pamięci podręcznikową wiedzę.",
    color: "secondary" as const,
  },
  {
    title: "Brak celowej strategii nauki?",
    description:
      "Czy dziecko uczy się chaosu – rozwiązuje przypadkowe arkusze, nie wiedząc, w których obszarach traci najwięcej punktów i jak powtarzać materiał, aby nie popełniać tych samych błędów?",
    color: "primary" as const,
  },
  {
    title: "Brak czasu i logistyczny maraton?",
    description:
      "Dowożenie dziecka na korepetycje na drugi koniec miasta zabiera cenny czas, który mogłoby przeznaczyć na regenerację lub efektywną naukę w domowym zaciszu.",
    color: "secondary" as const,
  },
]

const ABOUT_INTRO =
  "Od ponad 10 lat pracuję z dziećmi i młodzieżą. Z wykształcenia i pasji jestem poliglotką, a od lat prowadzę kameralną szkołę online. Doskonale znam potrzeby młodych ludzi i wiem, jak kluczowa w edukacji jest atmosfera bezpieczeństwa, wzajemnego zrozumienia i braku oceniania. Rodzice moich uczniów od dawna dziękowali mi za to, że ich dzieci wreszcie przestały bać się zajęć i zaczęły osiągać świetne wyniki."

const ABOUT_POINTS_HEADING = "Dlaczego wprowadzam biologię i chemię do mojej szkoły?"

const ABOUT_POINTS: AboutPoint[] = [
  {
    title: "Odpowiedź na Wasze potrzeby:",
    description:
      "To Wy – rodzice naszych uczniów – po sukcesach w nauce języków wielokrotnie pytaliście, czy nie mamy w zespole kogoś od biologii i chemii, komu można zaufać tak samo jak naszym lektorom.",
    color: "primary",
  },
  {
    title: "Selekcja i profesjonalizm:",
    description:
      "Dobry korepetytor z przedmiotów ścisłych musi nie tylko znać materiał, ale i potrafić go przekazać w prosty sposób. Rekrutuję wyłącznie osoby z pasją, empatią i unikalnym doświadczeniem egzaminacyjnym.",
    color: "secondary",
  },
  {
    title: "Przekonanie, że matura to gra strategiczna:",
    description:
      "Wysoki wynik z biologii i chemii to nie kwestia przypadku, lecz przemyślanego planu działania i opanowania arkuszy CKE.",
    color: "primary",
  },
]

const ABOUT_CLOSING =
  "W pakiecie otrzymujecie wygodę nauki online z własnego pokoju oraz pełne wsparcie Waszego dziecka w drodze na wymarzone studia. Lekcja próbna jest po to, aby Wasz maturzysta sam przekonał się, że przygotowania do matury mogą być ustrukturyzowane i bezstresowe."

const TUTORS: Tutor[] = [
  {
    name: "Magda",
    role: "Studentka II roku medycyny & Ekspertka od maturalnej strategii",
    bio: "Magda na swoim egzaminie maturalnym uzyskała spektakularny wynik 95% z biologii i chemii, otwierając sobie drzwi na kierunek lekarski. Doskonale wie, jak wygląda droga do tak wysokiego wyniku, jakie pułapki kryją się w arkuszach CKE i jakie błędy popełniają uczniowie najczęściej. Rozgryzła system maturalny: wie, jaką strategię przyjąć, jak dobierać zadania, aby się nie powtarzać, oraz jak formułować odpowiedzi pod klucz CKE, by nie tracić cennych punktów.",
  },
]

const METHOD_STEPS = [
  {
    title: "Diagnoza na start 🔍",
    description:
      "Zaczynamy od szczegółowego przeanalizowania poziomu ucznia, wyłapania luk w wiedzy oraz zidentyfikowania błędów w sposobie myślenia czy rozwiązywania zadań.",
    color: "primary" as const,
  },
  {
    title: "Precyzyjny plan działania i cele 📊",
    description:
      "Ustalamy indywidualny harmonogram pracy dopasowany do celu (matura podstawowa lub rozszerzona) i poziomu wyjściowego. Uczymy według jasnego planu, bez przypadku.",
    color: "secondary" as const,
  },
  {
    title: "Rozkładanie pojęć na czynniki pierwsze 🧩",
    description:
      "Zamiast kucia wzorów i reakcji na pamięć, tłumaczymy procesy biologiczne i chemiczne tak długo, aż wszystko stanie się jasne i logiczne.",
    color: "primary" as const,
  },
  {
    title: "Trening pod arkusze CKE i wymogi egzaminacyjne 🎯",
    description:
      "Pracujemy na oficjalnych standardach CKE, arkuszach maturalnych i wyselekcjonowanych zadaniach. Uczymy precyzyjnego języka biologicznego i chemicznego, zwalczając typowe błędy.",
    color: "secondary" as const,
  },
  {
    title: "Wygoda i pełne wsparcie 🏠",
    description:
      "100% zajęć odbywa się online. Uczeń pracuje ze swojego pokoju w przyjaznej, sprzyjającej skupieniu atmosferze, a Ty oszczędzasz czas na dojazdy.",
    color: "primary" as const,
  },
]

const REVIEWS = [
  {
    image: "/images/biologia-chemia/reviews/opinia-magda-chemia-1.png",
    alt: "Opinia uczennicy o zajęciach z chemii z Magdą",
    width: 890,
    height: 578,
  },
  {
    image: "/images/biologia-chemia/reviews/opinia-magda-chemia-2.png",
    alt: "Opinia uczennicy polecającej lekcje chemii z Magdaleną",
    width: 1024,
    height: 795,
  },
  {
    image: "/images/biologia-chemia/reviews/opinia-magda-chemia-3.jpg",
    alt: "Opinia rodzica dziękującego Magdzie za zajęcia",
    width: 961,
    height: 418,
  },
] as const

const RULES = [
  {
    title: "Umowa? Brak!",
    description:
      "Nie wiążesz się długoterminowymi umowami na cały rok. Obowiązuje prosty regulamin, a z zajęć możesz zrezygnować w dowolnym momencie.",
    icon: FileX,
    color: "primary" as const,
  },
  {
    title: "Wygodna płatność BLIK-iem",
    description:
      "Płacisz wygodnie przed zajęciami. Bez konieczności kupowania drogich pakietów z góry na cały semestr.",
    icon: Smartphone,
    color: "secondary" as const,
  },
  {
    title: "Lekcja próbna 0 zł",
    description:
      "Pierwsze spotkanie jest całkowicie bezpłatne i niezobowiązujące. Poznacie tutora, sprawdzicie poziom i zobowiązania.",
    icon: Gift,
    color: "primary" as const,
  },
  {
    title: "Pełna baza materiałów",
    description:
      "W cenie zajęć udostępniamy wszystkie niezbędne materiały, karty pracy i arkusze maturalne.",
    icon: BookOpen,
    color: "secondary" as const,
  },
]

export default function BiologiaChemiaLandingPage() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <section className="relative min-h-screen bg-background grid-pattern overflow-hidden flex items-center">
        <div className="dynamic-shape dynamic-shape-1" />
        <div className="dynamic-shape dynamic-shape-2" />

        <div className="container mx-auto px-4 py-10 lg:py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="min-w-0 space-y-6">
              <p className="text-sm sm:text-base font-medium text-primary tracking-wide text-pretty">
                Korepetycje z biologii i chemii online – do matury i na medycynę
              </p>

              <div className="relative min-w-0">
                <div className="absolute -top-4 -left-6 w-32 h-16 border-3 border-primary rounded-full transform -rotate-6 opacity-40" />
                <h1 className="relative font-serif font-bold leading-tight text-foreground break-words text-[clamp(1.35rem,1.05rem+2.2vw,3rem)]">
                  Twojemu dziecku marzą się studia medyczne lub weterynaryjne?
                </h1>
              </div>

              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed text-pretty">
                Pomagamy skutecznie przygotować się do matury z biologii i chemii na poziomie podstawowym oraz
                rozszerzonym. Stawiamy na sprawdzoną strategię, rozwiązywanie zadań według wymagań CKE i pełne
                zrozumienie materiału – bez bezmyślnego kucia na pamięć.
              </p>

              <div className="flex justify-start">
                <TrialCtaButton className="w-full sm:w-auto whitespace-normal h-auto min-h-12 text-center px-4 py-4 sm:px-8 sm:py-6">
                  Umów darmową lekcję próbną
                </TrialCtaButton>
              </div>
            </div>

            <div className="relative w-full min-w-0 max-w-[240px] sm:max-w-[260px] lg:max-w-[300px] mx-auto lg:mx-0">
              <div className="absolute -top-6 -right-6 w-40 h-20 border-4 border-primary rounded-full transform rotate-12 opacity-30 bg-gradient-to-br from-primary/10 to-secondary/10" />
              <div className="absolute -bottom-3 -left-3 w-20 h-20 border-3 border-secondary rounded-full transform -rotate-45 opacity-40 bg-gradient-to-tl from-secondary/10 to-primary/10" />
              <div className="relative z-10 bg-card rounded-2xl p-3 lg:p-4 shadow-2xl border border-border/50">
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/hero-aga.jpg"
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

      <section className="py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 lg:mb-16">
            <div className="relative inline-block max-w-full">
              <div className="absolute -top-3 -right-2 sm:-right-8 w-28 h-14 border-3 border-primary rounded-full transform rotate-12 opacity-50 pointer-events-none" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground text-balance break-words">
                Szkoła wymaga kucia na pamięć, a na medycynę liczy się każdy punkt?
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {PAIN_POINTS.map((point) => (
              <Card key={point.title} className="bg-card border-0 shadow-lg h-full min-w-0">
                <CardContent className="p-6 sm:p-8 space-y-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center",
                      point.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
                    )}
                  >
                    <span
                      className={cn(
                        "text-2xl font-bold",
                        point.color === "primary" ? "text-primary" : "text-secondary"
                      )}
                    >
                      ?
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground break-words">{point.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{point.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <AboutSection
        intro={ABOUT_INTRO}
        pointsHeading={ABOUT_POINTS_HEADING}
        points={ABOUT_POINTS}
        closing={ABOUT_CLOSING}
        imagePriority={false}
      />

      <TeamSection
        heading="Egzaminacyjni praktycy i przyszli lekarze 🧬🧪"
        intro="Nie stawiamy na akademicką nudę. Do naszego zespołu dołączają osoby, które same niedawno przeszły przez ścieżkę maturalną, osiągnęły wybitne wyniki i doskonale wiedzą, jak rozpracować wymagania egzaminatorów."
        tutors={TUTORS}
      />

      <section className="py-12 sm:py-16 lg:py-24 bg-background grid-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 lg:mb-16">
            <div className="relative inline-block max-w-full">
              <div className="absolute -top-3 -right-2 sm:-right-8 w-28 h-14 border-3 border-secondary rounded-full transform rotate-12 opacity-50 pointer-events-none" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground text-balance break-words">
                Jak pracujemy z Twoim dzieckiem?
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {METHOD_STEPS.map((step, index) => (
              <Card
                key={step.title}
                className={cn(
                  "bg-card border-0 shadow-lg h-full min-w-0",
                  index === METHOD_STEPS.length - 1 ? "sm:col-span-2 sm:max-w-2xl sm:mx-auto" : ""
                )}
              >
                <CardContent className="p-6 sm:p-8 flex items-start gap-4 sm:gap-5">
                  <div
                    className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 font-serif text-xl font-bold",
                      step.color === "primary" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"
                    )}
                    aria-hidden="true"
                  >
                    {index + 1}
                  </div>
                  <div className="space-y-2 min-w-0">
                    <h3 className="font-serif text-xl font-bold text-foreground break-words">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {REVIEWS.length > 0 && (
        <section className="py-12 sm:py-16 lg:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 lg:mb-16">
              <div className="relative inline-block max-w-full">
                <div className="absolute -top-2 -left-2 sm:-left-6 w-24 h-12 border-3 border-secondary rounded-full transform -rotate-12 opacity-50 pointer-events-none" />
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground text-balance break-words">
                  Co mówią o nas rodzice i maturzyści:
                </h2>
              </div>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
              {REVIEWS.map((review, index) => (
                <Card
                  key={review.image}
                  className={cn(
                    "bg-card border-0 shadow-lg overflow-hidden",
                    REVIEWS.length % 2 === 1 && index === REVIEWS.length - 1
                      ? "sm:col-span-2 sm:max-w-md sm:mx-auto"
                      : ""
                  )}
                >
                  <CardContent className="p-3 sm:p-4">
                    <div className="relative w-full rounded-lg overflow-hidden bg-background/80">
                      <Image
                        src={review.image}
                        alt={review.alt}
                        width={review.width}
                        height={review.height}
                        loading="lazy"
                        sizes="(max-width: 640px) 92vw, 45vw"
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12 sm:py-16 lg:py-24 bg-background grid-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 lg:mb-16">
            <div className="relative inline-block max-w-full">
              <div className="absolute -top-3 -right-2 sm:-right-8 w-28 h-14 border-3 border-primary rounded-full transform rotate-12 opacity-50 pointer-events-none" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground text-balance break-words">
                Przejrzyste zasady. Zero haczyków.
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

      <section id="formularz" className="py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="relative inline-block max-w-full">
              <div className="absolute -top-3 -right-2 sm:-right-8 w-28 h-14 border-3 border-primary rounded-full transform rotate-12 opacity-50 pointer-events-none" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground text-balance break-words">
                Zrób pierwszy krok w stronę wymarzonych studiów medycznych. Umów bezpłatną lekcję próbną!
              </h2>
            </div>
          </div>
          <BiologiaChemiaLeadForm />
        </div>
      </section>
    </main>
  )
}
