import { Card, CardContent } from "@/components/ui/card"
import { TrialCtaButton } from "@/components/trial-cta-button"
import Image from "next/image"

export type Tutor = {
  name: string
  photo?: string
  role?: string
  bio: string
}

const DEFAULT_TUTORS: Tutor[] = [
  {
    name: "Lidia",
    photo: "/images/tutors/lidia.jpg",
    bio:
      "Specjalistka od „rozgadywania\". Potrafi przełamać lody w kilka minut. Ma ogromne pokłady cierpliwości i potrafi dostosować tempo do każdego, nawet najbardziej zestresowanego ucznia. Z nią zapomnisz, czym jest paraliż przed mówieniem.",
  },
  {
    name: "Kasia",
    photo: "/images/tutors/kasia.jpg",
    bio:
      "Mistrzyni praktycznego angielskiego. Skupia się na żywym języku, którego naprawdę potrzebujesz w pracy i w podróży. Pokazuje, że błędy są naturalną częścią nauki, a nie powodem do wstydu. Na jej lekcjach po prostu dobrze się rozmawia.",
  },
  {
    name: "Julia",
    photo: "/images/tutors/julia.jpg",
    bio:
      "Wulkan kreatywności i ciepła. Wyróżnia ją ogromna empatia – doskonale rozumie Twoje obawy i dba o to, abyś na lekcji czuła się w 100% bezpiecznie. Dobiera tematy tak, że rozmawiacie o tym, co naprawdę Cię interesuje, a bariera językowa znika sama.",
  },
]

const DEFAULT_HEADING = "Poznaj mój zespół – dzięki niemu polubisz angielski"
const DEFAULT_INTRO =
  "Nie działam sama! Stworzyłam zespół wyjątkowych lektorów, którzy dzielą moją filozofię pracy. To nie są surowi nauczyciele z czerwonym długopisem. To empatyczni partnerzy w rozmowie, którzy wiedzą, jak stworzyć bezstresową atmosferę i pomóc Ci otworzyć się na język."

export function TeamSection({
  heading = DEFAULT_HEADING,
  intro = DEFAULT_INTRO,
  showBios = true,
  tutors = DEFAULT_TUTORS,
}: {
  heading?: string
  intro?: string
  showBios?: boolean
  tutors?: Tutor[]
}) {
  // Rosters of three or more keep the original three-column layout; a shorter
  // roster (e.g. the maths page) centers in a narrower two-column grid instead
  // of leaving a hole in the third column.
  const gridClassName =
    tutors.length >= 3
      ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
      : tutors.length === 1
        ? tutors[0]?.photo
          ? "grid max-w-lg mx-auto"
          : "grid max-w-3xl mx-auto"
        : "grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto"

  return (
    <section id="zespol" className="py-12 sm:py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="relative inline-block">
            <div className="absolute -top-3 -right-8 w-28 h-14 border-3 border-secondary rounded-full transform rotate-12 opacity-50"></div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground">{heading}</h2>
          </div>
          <p className="text-xl text-muted-foreground mt-4">{intro}</p>
        </div>

        <div className={gridClassName}>
          {tutors.map((tutor, index) => (
            <Card
              key={index}
              className={
                tutor.photo
                  ? "bg-card border-0 shadow-lg h-full overflow-hidden py-0 w-[280px] mx-auto sm:w-auto sm:mx-0"
                  : "bg-card border-0 shadow-lg h-full w-full"
              }
            >
              {tutor.photo ? (
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-t-xl">
                  <Image
                    src={tutor.photo}
                    alt={tutor.name}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 45vw, 320px"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <CardContent className={tutor.photo ? "p-6 text-center space-y-3" : "p-6 sm:p-8 text-center space-y-3"}>
                <h3 className="font-serif text-xl font-bold text-foreground">{tutor.name}</h3>
                {tutor.role ? <p className="text-sm font-medium text-primary leading-snug">{tutor.role}</p> : null}
                {showBios ? <p className="text-muted-foreground leading-relaxed">{tutor.bio}</p> : null}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <TrialCtaButton />
        </div>
      </div>
    </section>
  )
}
