import { Card, CardContent } from "@/components/ui/card"
import { TrialCtaButton } from "@/components/trial-cta-button"
import Image from "next/image"
import type { ReactNode } from "react"

type SpanishTutor = {
  key: string
  // Optional: without a photo the card shows the text across the full width.
  // To add one later, drop a 3:4 JPG into public/images/hiszpanski/ and set the path here.
  photo?: string
  alt: string
  title: string
  paragraphs: ReactNode[]
}

const TUTORS: SpanishTutor[] = [
  {
    key: "gabi",
    photo: "/images/hiszpanski/tutor-gabi.jpg",
    alt: "Gabi - lektorka języka hiszpańskiego",
    title: "Gabrysia – Filolożka i pasjonatka Hiszpanii.",
    paragraphs: [
      "Mieszkała w Madrycie i Sewilli, a na Półwysep Iberyjski wraca za każdym razem, gdy tylko może – bo Hiszpania to jej absolutne miejsce na ziemi.",
      "Gabi wprowadzi Cię w autentyczny, żywy język, którym lokalsi rozmawiają w kawiarniach i na ulicach. Zapomnij o sztywnych dialogach z podręcznika. Z nią nie tylko zaczniesz mówić naturalnie, ale też od pierwszych minut poczujesz ten unikalny, słoneczny vibe!",
    ],
  },
  {
    key: "agnieszka",
    photo: "/images/hiszpanski/tutor-agnieszka.jpg",
    alt: "Agnieszka - lektorka języka hiszpańskiego",
    title: "Agnieszka – Certyfikat DELE C1 i hiszpański od 12. roku życia.",
    paragraphs: [
      <>
        Z hiszpańskim idzie przez życie od 12. roku życia. Zaczęło się niewinnie – od oglądania <em>Violetty</em> – a
        potem przerodziło w prawdziwą pasję w liceum dwujęzycznym. Prawdziwy test i zderzenie z kulturą przyszły na
        wymianie studenckiej w Murcji, gdzie odkryła zupełnie nowe oblicze Hiszpanii (i samego języka!).
      </>,
      "Dziś uwielbia opowiadać o swoich początkowych wpadkach językowych, hiszpańskich ciekawostkach i szokach kulturowych. W 2024 roku potwierdziła swoją wiedzę certyfikatem DELE C1. Ponieważ sama uczyła się u wielu różnych nauczycieli, doskonale wie, jak ogromną różnicę robi dobry lektor na starcie. Wymaga dużo od siebie, ale na zajęciach przede wszystkim dba o jedno: żeby każdy uczeń czuł się swobodnie i bez stresu mówił po hiszpańsku.",
    ],
  },
]

export function SpanishTutorSection() {
  return (
    <section id="zespol" className="py-12 sm:py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="relative inline-block">
            <div className="absolute -top-3 -right-8 w-28 h-14 border-3 border-secondary rounded-full transform rotate-12 opacity-50"></div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground">
              Poznaj Gabi i Agnieszkę – lektorki, z którymi natychmiast złapiesz hiszpański luz! 💃
            </h2>
          </div>
          <p className="text-xl text-muted-foreground mt-4">
            Bardzo dbam o to, z kim uczysz się hiszpańskiego. Chcę, żeby każda lekcja była dla Ciebie bezpieczną
            przestrzenią, resetem po pracy i czystą frajdą. Dlatego współpracuję wyłącznie z osobami, które dzielą moją
            pasję i energię.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto space-y-10">
          <div className="absolute -top-5 -left-5 w-36 h-18 border-4 border-brand-terracotta rounded-full transform -rotate-6 opacity-40"></div>
          {TUTORS.map((tutor) => (
            <Card key={tutor.key} className="relative z-10 bg-card border-0 shadow-lg overflow-hidden py-0">
              <div className={tutor.photo ? "grid md:grid-cols-2 items-center" : "grid"}>
                {tutor.photo ? (
                  // The photos are exactly 3:4, so a matching aspect box shows them whole.
                  <div className="relative w-full aspect-[3/4]">
                    <Image
                      src={tutor.photo}
                      alt={tutor.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 92vw, 50vw"
                      className="object-contain"
                    />
                  </div>
                ) : null}
                <CardContent
                  className={
                    tutor.photo
                      ? "p-8 lg:p-10 flex flex-col justify-center space-y-4"
                      : "p-8 lg:p-12 flex flex-col justify-center space-y-4 max-w-3xl mx-auto"
                  }
                >
                  <h3 className="font-serif text-2xl font-bold text-foreground">{tutor.title}</h3>
                  {tutor.paragraphs.map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <TrialCtaButton className="bg-brand-spanish-yellow text-foreground hover:bg-brand-spanish-yellow/90" />
        </div>
      </div>
    </section>
  )
}
