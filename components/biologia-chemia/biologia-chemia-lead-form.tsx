"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  BIOLOGIA_CHEMIA_LEVELS,
  THANK_YOU_PATHS,
  type BiologiaChemiaLevel,
} from "@/lib/leadSource"
import { cn } from "@/lib/utils"

export function BiologiaChemiaLeadForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: "",
    childInfo: "",
    email: "",
    phone: "",
    company: "",
  })
  const [level, setLevel] = useState<BiologiaChemiaLevel | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "error">("idle")
  const [errorText, setErrorText] = useState<string | null>(null)
  const [consentChecked, setConsentChecked] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    setErrorText(null)

    try {
      if (!formData.firstName.trim() || !formData.email.trim() || !formData.phone.trim()) {
        setSubmitStatus("error")
        setErrorText("Uzupełnij wszystkie pola.")
        setIsSubmitting(false)
        return
      }

      if (!formData.childInfo.trim()) {
        setSubmitStatus("error")
        setErrorText("Podaj imię maturzysty.")
        setIsSubmitting(false)
        return
      }

      if (!level) {
        setSubmitStatus("error")
        setErrorText("Zaznacz poziom matury.")
        setIsSubmitting(false)
        return
      }

      if (!consentChecked) {
        setSubmitStatus("error")
        setErrorText("Wyrażenie zgody na przetwarzanie danych jest wymagane.")
        setIsSubmitting(false)
        return
      }

      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "biologia-chemia",
          level,
        }),
      })

      const maybeJson = await res.json().catch(() => null)

      if (!res.ok) {
        const rawError = maybeJson && (maybeJson.error || maybeJson.message)
        setSubmitStatus("error")
        setErrorText(
          typeof rawError === "string" && rawError.trim()
            ? rawError
            : "Coś poszło nie tak. Spróbuj ponownie."
        )
        return
      }

      setFormData({ firstName: "", childInfo: "", email: "", phone: "", company: "" })
      setLevel(null)
      setConsentChecked(false)
      router.push(THANK_YOU_PATHS["biologia-chemia"])
      return
    } catch (err: any) {
      setSubmitStatus("error")
      setErrorText(err?.message || "Wystąpił nieoczekiwany błąd.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <Card className="bg-card border-0 shadow-lg max-w-xl mx-auto">
      <CardContent className="p-6 sm:p-8">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div className="absolute left-[-9999px] top-[-9999px]" aria-hidden="true">
              <label htmlFor="company-biologia-chemia">Nie wypełniaj tego pola</label>
              <input
                id="company-biologia-chemia"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            <Input
              name="firstName"
              placeholder="Imię rodzica"
              className="bg-background"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            <Input
              name="childInfo"
              placeholder="Imię maturzysty"
              className="bg-background"
              value={formData.childInfo}
              onChange={handleChange}
              required
            />

            <Input
              name="email"
              placeholder="Adres e-mail"
              type="email"
              className="bg-background"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Input
              name="phone"
              placeholder="Numer telefonu"
              type="tel"
              className="bg-background"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <fieldset>
              <legend className="text-sm font-medium text-foreground mb-3">Poziom matury</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BIOLOGIA_CHEMIA_LEVELS.map((option) => (
                  <label
                    key={option}
                    className={cn(
                      "flex items-center justify-center rounded-lg border-2 px-4 py-3 text-sm text-center font-medium cursor-pointer transition-colors",
                      level === option
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground hover:border-primary/50"
                    )}
                  >
                    <input
                      type="radio"
                      name="level-biologia-chemia"
                      value={option}
                      checked={level === option}
                      onChange={() => setLevel(option)}
                      className="sr-only"
                      required
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="flex items-start gap-3 text-sm text-muted-foreground">
              <input
                type="checkbox"
                required
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-1 h-4 w-4 flex-shrink-0 rounded border-input accent-primary"
              />
              <span>
                Wyrażam zgodę na przetwarzanie moich danych osobowych (imię, e-mail, telefon) w celu kontaktu i
                umówienia bezpłatnej lekcji próbnej.
              </span>
            </label>

            {submitStatus === "error" && (
              <div className="p-4 bg-red-100 text-red-800 rounded-md" role="status" aria-live="assertive">
                {errorText ?? "Wystąpił błąd. Spróbuj ponownie później."}
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-base py-6 whitespace-normal h-auto min-h-12"
              disabled={isSubmitting || !consentChecked}
            >
              {isSubmitting ? "Wysyłanie..." : "Zapisuję dziecko na darmową lekcję"}
            </Button>

            <p className="text-sm text-muted-foreground text-center">
              Wysyłając zgłoszenie, do niczego się nie zobowiązujesz. Skontaktuję się z Tobą, aby dobrać odpowiedniego
              tutora i ustalić wygodny termin spotkania.
            </p>

            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              Administratorem Twoich danych jest Szkoła Muzyczno-Lingwistyczna Akademia Kreatywności Agnieszka
              Stokłosa, ul. Miedziana 12/28, 53-441 Wrocław, NIP 7521430296. Dane przetwarzamy wyłącznie w celu
              kontaktu w sprawie lekcji próbnej. Masz prawo dostępu, poprawiania i usunięcia danych. Szczegóły w{" "}
              <a href="/polityka-prywatnosci" className="text-primary underline underline-offset-2">
                Polityce Prywatności
              </a>
              .
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
