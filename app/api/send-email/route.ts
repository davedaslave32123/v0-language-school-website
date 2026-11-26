import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import {
  BIOLOGIA_CHEMIA_LEVELS,
  ENGLISH_GROUPS_FREQUENCIES,
  ENGLISH_GROUPS_LEVELS,
  FRENCH_LEVELS,
  LEAD_SOURCES,
  LEAD_SOURCE_LABELS,
  OSMOKLASISTA_BOTTOM_INTERESTS,
  SPANISH_LEVELS,
  type BiologiaChemiaLevel,
  type EnglishGroupsFrequency,
  type EnglishGroupsLevel,
  type FrenchLevel,
  type LeadSource,
  type OsmoklasistaBottomInterest,
  type SpanishLevel,
} from '@/lib/leadSource'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}))
    const { firstName, email, phone, company, source, level, frequency, interest, childInfo } = body || {}

    // Honeypot: real users never see/fill `company`. If it's set, it's a bot.
    // Respond with success so the bot believes it worked, but send nothing.
    if (typeof company === 'string' && company.trim() !== '') {
      return NextResponse.json({ success: true }, { status: 200 })
    }

    // Server-side validation of all 3 fields.
    const name = typeof firstName === 'string' ? firstName.trim() : ''
    const mail = typeof email === 'string' ? email.trim() : ''
    const tel = typeof phone === 'string' ? phone.trim() : ''
    const digits = tel.replace(/[^\d]/g, '')

    if (!name || name.length > 100) {
      return NextResponse.json({ success: false, error: 'Podaj poprawne imię.' }, { status: 400 })
    }
    if (!mail || !EMAIL_REGEX.test(mail) || mail.length > 254) {
      return NextResponse.json({ success: false, error: 'Podaj poprawny adres e-mail.' }, { status: 400 })
    }
    if (digits.length < 9 || digits.length > 15) {
      return NextResponse.json({ success: false, error: 'Podaj poprawny numer telefonu.' }, { status: 400 })
    }

    if (!LEAD_SOURCES.includes(source)) {
      return NextResponse.json(
        { success: false, error: 'Nieprawidłowe źródło zgłoszenia.' },
        { status: 400 }
      )
    }
    const leadSource = source as LeadSource

    // Spanish leads must declare a learning level (the form enforces this too).
    let spanishLevel: SpanishLevel | null = null
    if (leadSource === 'spanish') {
      if (!SPANISH_LEVELS.includes(level)) {
        return NextResponse.json(
          { success: false, error: 'Zaznacz, na jakim etapie nauki jesteś.' },
          { status: 400 }
        )
      }
      spanishLevel = level as SpanishLevel
    }

    // French leads may optionally declare a level; anything else is ignored.
    const frenchLevel: FrenchLevel | null =
      leadSource === 'french' && FRENCH_LEVELS.includes(level) ? (level as FrenchLevel) : null

    // English-groups leads must declare level + frequency.
    let groupsLevel: EnglishGroupsLevel | null = null
    let groupsFrequency: EnglishGroupsFrequency | null = null
    if (leadSource === 'english-groups') {
      if (!ENGLISH_GROUPS_LEVELS.includes(level)) {
        return NextResponse.json(
          { success: false, error: 'Zaznacz, jak oceniasz swój poziom.' },
          { status: 400 }
        )
      }
      if (!ENGLISH_GROUPS_FREQUENCIES.includes(frequency)) {
        return NextResponse.json(
          { success: false, error: 'Zaznacz częstotliwość zajęć.' },
          { status: 400 }
        )
      }
      groupsLevel = level as EnglishGroupsLevel
      groupsFrequency = frequency as EnglishGroupsFrequency
    }

    let osmoklasistaInterest: OsmoklasistaBottomInterest | null = null
    if (leadSource === 'osmoklasista') {
      const bottomChoice =
        typeof interest === 'string' &&
        OSMOKLASISTA_BOTTOM_INTERESTS.includes(interest as OsmoklasistaBottomInterest)
          ? (interest as OsmoklasistaBottomInterest)
          : null

      if (!bottomChoice) {
        return NextResponse.json(
          { success: false, error: 'Wybierz preferowaną formę zajęć.' },
          { status: 400 }
        )
      }

      osmoklasistaInterest = bottomChoice
    }

    // Maths leads must say who the lesson is for (name + school year / age).
    // Biology/chemistry leads send the matura student's first name.
    let mathsChildInfo: string | null = null
    if (leadSource === 'matematyka' || leadSource === 'biologia-chemia') {
      const child = typeof childInfo === 'string' ? childInfo.trim() : ''
      if (!child || child.length > 200) {
        return NextResponse.json(
          {
            success: false,
            error:
              leadSource === 'biologia-chemia'
                ? 'Podaj imię maturzysty.'
                : 'Podaj imię oraz klasę lub wiek dziecka.',
          },
          { status: 400 }
        )
      }
      mathsChildInfo = child
    }

    let examLevel: BiologiaChemiaLevel | null = null
    if (leadSource === 'biologia-chemia') {
      if (!BIOLOGIA_CHEMIA_LEVELS.includes(level)) {
        return NextResponse.json(
          { success: false, error: 'Zaznacz poziom matury.' },
          { status: 400 }
        )
      }
      examLevel = level as BiologiaChemiaLevel
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'Brak RESEND_API_KEY w środowisku' },
        { status: 500 }
      )
    }

    const resend = new Resend(process.env.RESEND_API_KEY)

    const sourceLabel = LEAD_SOURCE_LABELS[leadSource]

    const isOsmoklasista = leadSource === 'osmoklasista'
    const isMatematyka = leadSource === 'matematyka'
    const isBiologiaChemia = leadSource === 'biologia-chemia'

    // English keeps its original subject/body; Spanish and english-groups get labelled variants.
    const subject = isOsmoklasista || isMatematyka || isBiologiaChemia
      ? `Nowe zgłoszenie (${sourceLabel}) – lekcja próbna od ${name}`
      : leadSource === 'spanish' || leadSource === 'french'
        ? `Nowe zgłoszenie (${sourceLabel}) – lekcja próbna od ${name}`
        : leadSource === 'english-groups'
          ? `Nowe zgłoszenie (${sourceLabel}) – lekcja próbna od ${name}`
          : `Nowe zgłoszenie na lekcję próbną od ${name}`

    const levelTextLine = spanishLevel
      ? `\nPoziom: ${spanishLevel}`
      : frenchLevel
        ? `\nPoziom: ${frenchLevel}`
        : groupsLevel
        ? `\nPoziom: ${groupsLevel}`
        : ''
    const levelHtmlLine = spanishLevel
      ? `<p><strong>Poziom:</strong> ${spanishLevel}</p>`
      : frenchLevel
        ? `<p><strong>Poziom:</strong> ${frenchLevel}</p>`
        : groupsLevel
        ? `<p><strong>Poziom:</strong> ${groupsLevel}</p>`
        : ''
    const frequencyTextLine = groupsFrequency ? `\nCzęstotliwość: ${groupsFrequency}` : ''
    const frequencyHtmlLine = groupsFrequency
      ? `<p><strong>Częstotliwość:</strong> ${groupsFrequency}</p>`
      : ''
    const sourceTextLine =
      leadSource === 'spanish' || leadSource === 'english-groups' || leadSource === 'french'
        ? `\nJęzyk: ${sourceLabel}`
        : ''
    const sourceHtmlLine =
      leadSource === 'spanish' || leadSource === 'english-groups' || leadSource === 'french'
        ? `<p><strong>Język:</strong> ${sourceLabel}</p>`
        : ''

    const interestTextLine =
      isOsmoklasista && osmoklasistaInterest ? `\nPreferowana forma zajęć: ${osmoklasistaInterest}` : ''
    const interestHtmlLine =
      isOsmoklasista && osmoklasistaInterest
        ? `<p><strong>Preferowana forma zajęć:</strong> ${osmoklasistaInterest}</p>`
        : ''
    const osmoklasistaSourceTextLine = isOsmoklasista ? `\nJęzyk: ${sourceLabel}` : ''
    const osmoklasistaSourceHtmlLine = isOsmoklasista ? `<p><strong>Język:</strong> ${sourceLabel}</p>` : ''

    const matematykaSourceTextLine =
      isMatematyka || isBiologiaChemia ? `\nPrzedmiot: ${sourceLabel}` : ''
    const matematykaSourceHtmlLine =
      isMatematyka || isBiologiaChemia ? `<p><strong>Przedmiot:</strong> ${sourceLabel}</p>` : ''
    const childFieldLabel = isBiologiaChemia ? 'Imię maturzysty' : 'Dziecko (imię i klasa/wiek)'
    const childTextLine = mathsChildInfo ? `\n${childFieldLabel}: ${mathsChildInfo}` : ''
    const childHtmlLine = mathsChildInfo
      ? `<p><strong>${childFieldLabel}:</strong> ${mathsChildInfo}</p>`
      : ''
    const examLevelTextLine = examLevel ? `\nPoziom matury: ${examLevel}` : ''
    const examLevelHtmlLine = examLevel
      ? `<p><strong>Poziom matury:</strong> ${examLevel}</p>`
      : ''

    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: ['kontakt@agaodjezykow.com'],
      replyTo: mail,
      subject,
      text:
`Imię: ${name}${childTextLine}
Email: ${mail}
Telefon: ${tel}${sourceTextLine}${osmoklasistaSourceTextLine}${matematykaSourceTextLine}${levelTextLine}${examLevelTextLine}${frequencyTextLine}${interestTextLine}
-------------------------
Zgłoszenie na bezpłatną lekcję próbną.`,
      html: `
        <h2>Nowe zgłoszenie na bezpłatną lekcję próbną</h2>
        <p><strong>Imię:</strong> ${name}</p>
        ${childHtmlLine}<p><strong>Email:</strong> ${mail}</p>
        <p><strong>Telefon:</strong> ${tel}</p>
        ${sourceHtmlLine}${osmoklasistaSourceHtmlLine}${matematykaSourceHtmlLine}${levelHtmlLine}${examLevelHtmlLine}${frequencyHtmlLine}${interestHtmlLine}
      `,
      tags: [{ name: 'source', value: leadSource }],
    })

    if (error) {
      console.error('[send-email] Resend error:', error)
      return NextResponse.json(
        { success: false, error: error.message || 'Nie udało się wysłać wiadomości.' },
        { status: 502 }
      )
    }
    return NextResponse.json({ success: true, data }, { status: 200 })
  } catch (e: any) {
    console.error('[send-email] Unexpected error:', e)
    return NextResponse.json(
      { success: false, error: e?.message ?? 'Wystąpił nieoczekiwany błąd.' },
      { status: 500 }
    )
  }
}
