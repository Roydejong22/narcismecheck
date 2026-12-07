# narcismecheck.nl

Quiz funnel: landingspagina → keuze (partner, ex of familielid) → quiz (20 stellingen) → e-mail → teaser-resultaat → Stripe Checkout (€9,95) → het rapport gaat automatisch per e-mail via Resend.

Gebouwd met Next.js (App Router), TypeScript, Tailwind CSS, Stripe en Resend met React Email. Er is geen database: de antwoorden gaan als string van 20 cijfers mee in de metadata van de Stripe Checkout Session, samen met de keuze (`relation`: `partner`, `ex` of `familie`). De webhook en de bedankpagina berekenen daarmee de score en kiezen de juiste teksten.

## Waar staat wat?

| Bestand | Inhoud |
| --- | --- |
| `app/globals.css` | **Design tokens**: merkkleuren (`navy`, `accent`, `accent-soft`, `section`, `ink`, `muted`, `line`), radius (`rounded-btn` 10px, `rounded-card` 14px) en breedte (`max-w-site` 1140px) |
| `components/ui.tsx` | Herbruikbare knoppen, cards, invoervelden en paginalayouts. Gebruik deze voor nieuwe pagina's |
| `lib/report-content.ts` | **Alle rapportteksten**, per relatie (partner, ex, familielid): opening, uitleg per categorie, rode vlaggen, de 5 varianten van "Wat betekent dit?", vervolgstappen en hulp |
| `lib/relations.ts` | De drie keuzes aan het begin van de quiz, met hun labels |
| `lib/site-content.ts` | Korte gedeelde teksten: namen van categorieën en treden, disclaimer, prijs, social proof-regel |
| `lib/questions.ts` | De 20 stellingen, elk in drie versies (partner, ex, familielid). Wijzig je de volgorde of vragen? Verhoog dan `QUIZ_VERSION` in `site-content.ts` |
| `lib/scoring.ts` | Scoreberekening (totaal, %, trede, categorieën, rode vlaggen) |
| `emails/NarcismeRapport.tsx` | De e-mailtemplate (React Email) |
| `app/api/checkout` | Maakt de Stripe Checkout Session aan |
| `app/api/webhook/stripe` | Controleert de signature, berekent de score en verstuurt het rapport |
| `app/api/subscribe` | Zet het e-mailadres als contact in Resend |

De namen van categorieën en treden staan apart in `site-content.ts`, omdat de website ze ook toont. Zo komen de betaalde rapportteksten niet in de JavaScript van de browser terecht.

## 1. Lokaal starten

Je hebt Node.js 20 of nieuwer nodig.

```bash
npm install
cp .env.example .env.local   # en vul de waarden in (zie hieronder)
npm run dev
```

Open http://localhost:3000.

## 2. Stripe instellen

1. Maak een account aan op https://dashboard.stripe.com en blijf voorlopig in **testmodus**.
2. **API-key:** ga naar *Developers → API keys* en kopieer de *Secret key* (`sk_test_...`) naar `STRIPE_SECRET_KEY`.
3. **Betaalmethodes:** ga naar *Settings → Payment methods* en zet **iDEAL**, **Bancontact** en **Cards** aan. De code laat alleen deze drie toe, en Stripe toont een methode alleen als hij ook in het Dashboard aan staat.
4. **Bedrijfsgegevens:** vul onder *Settings → Business* je bedrijfsnaam en adres in. Die staan op de betaalpagina en de bon.

### Webhook lokaal testen met de Stripe CLI

1. Installeer de Stripe CLI: https://docs.stripe.com/stripe-cli (Windows: `scoop install stripe`, of download de .exe).
2. Log in:
   ```bash
   stripe login
   ```
3. Stuur webhooks door naar je lokale server:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhook/stripe
   ```
4. De CLI toont een geheim (`whsec_...`). Zet dat in `STRIPE_WEBHOOK_SECRET` in `.env.local` en herstart `npm run dev`.
5. Doorloop de funnel en betaal met testkaart `4242 4242 4242 4242` (willekeurige datum in de toekomst en CVC), of kies iDEAL en klik op "Authorize test payment".
6. In de terminal van `stripe listen` zie je `checkout.session.completed` met status `200`, en het rapport komt binnen op het opgegeven adres.

> Let op: de session die je via `stripe trigger checkout.session.completed` kunt nabootsen heeft geen `answers` in de metadata. Die wordt dus netjes genegeerd. Test daarom via de echte funnel.

### Webhook in productie

1. Ga in het Dashboard naar *Developers → Webhooks → Add endpoint*.
2. URL: `https://narcismecheck.nl/api/webhook/stripe`
3. Events: `checkout.session.completed` en `checkout.session.async_payment_succeeded`.
4. Kopieer het *Signing secret* (`whsec_...`) naar `STRIPE_WEBHOOK_SECRET` in Vercel. Dit geheim is anders dan dat van de CLI.
5. Ga je live? Herhaal dit in **live mode** en gebruik de live key (`sk_live_...`).

**Dubbele rapporten:** het rapport wordt verstuurd met de `session.id` als idempotency key bij Resend. Als Stripe een event opnieuw stuurt, of als beide events binnenkomen, gaat er maar één mail uit. Mislukt het versturen? Dan antwoordt de webhook met 500 en probeert Stripe het later opnieuw.

## 3. Resend instellen

1. Maak een account aan op https://resend.com.
2. **Domein verifiëren:** ga naar *Domains → Add domain* en vul `narcismecheck.nl` in (of een subdomein zoals `mail.narcismecheck.nl`).
3. Voeg de DNS-records die Resend toont (SPF/MX en DKIM, en een aanbevolen DMARC-record) toe bij je domeinregistrar. Klik daarna op *Verify*. Dit kan van een paar minuten tot een paar uur duren.
4. **API-key:** ga naar *API Keys → Create API key* met *Sending access* (of *Full access*, nodig om contacten op te slaan) en kopieer hem naar `RESEND_API_KEY`.
5. **Afzender:** zet `RESEND_FROM_EMAIL` op een adres op je geverifieerde domein, bijvoorbeeld `Narcismecheck <rapport@narcismecheck.nl>`.
6. **Contactenlijst (optioneel):** maak onder *Audience* een segment (vroeger heette dat "Audience") aan en zet de ID in `RESEND_AUDIENCE_ID`. Laat je dit leeg, dan worden e-mailadressen niet opgeslagen. De funnel werkt dan gewoon door.

Testen voordat je domein geverifieerd is? Gebruik tijdelijk `onboarding@resend.dev` als afzender. Je kunt dan alleen mailen naar het adres van je eigen Resend-account.

### E-mail bekijken

Wil je de template zien zonder iets te betalen? Render hem met een klein script (bijvoorbeeld via `npx tsx`) met `render()` uit `@react-email/components` en een voorbeeld-uitslag van `scoreAnswers("34231432104321432143")`.

## 4. Deployen op Vercel

1. Zet de code in een Git-repository (GitHub, GitLab of Bitbucket).
2. Ga naar https://vercel.com/new, importeer de repo en laat het framework op **Next.js** staan.
3. Voeg onder *Environment Variables* toe:

   | Naam | Waarde |
   | --- | --- |
   | `STRIPE_SECRET_KEY` | `sk_live_...` (of `sk_test_...` om eerst te testen) |
   | `STRIPE_WEBHOOK_SECRET` | `whsec_...` van het productie-webhook-endpoint |
   | `RESEND_API_KEY` | `re_...` |
   | `RESEND_FROM_EMAIL` | `Narcismecheck <rapport@narcismecheck.nl>` |
   | `RESEND_AUDIENCE_ID` | optioneel |
   | `NEXT_PUBLIC_SITE_URL` | `https://narcismecheck.nl` |

4. Klik op *Deploy*.
5. **Domein:** voeg onder *Settings → Domains* `narcismecheck.nl` (en `www`) toe en stel de DNS-records in die Vercel aangeeft.
6. Maak het Stripe-webhook-endpoint aan (zie hierboven) met je echte domein, en doe één testbetaling van begin tot eind.

`NEXT_PUBLIC_SITE_URL` wordt tijdens de build ingelezen. Pas je hem aan? Deploy dan opnieuw.

## Checklist voor livegang

- [ ] Vervang de social proof-regel in `lib/site-content.ts` door een echt cijfer
- [ ] Vul `/privacy`, `/voorwaarden` en `/contact` in (nu nog placeholders) en laat ze juridisch controleren
- [ ] Vul het upsell-blok op `/bedankt` in, of haal het weg
- [ ] Lees de rapportteksten in `lib/report-content.ts` na
- [ ] Doe een testbetaling in live mode en stort het bedrag terug

## Privacy

- De quizantwoorden staan alleen in de browser (localStorage) en in de metadata van de Stripe-betaling.
- Er worden nooit namen of andere gegevens over de partner gevraagd of opgeslagen.
- Na een geslaagde betaling worden de antwoorden en het e-mailadres uit de browser gewist.
