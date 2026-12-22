import { Missing } from "./components/missing";
import { site } from "./site";

const contact = (
  <p>
    {site.name}
    <br />
    {site.street}, {site.postalCode}&nbsp;{site.city}
    <br />
    Telefon: <a href={site.phoneHref}>{site.phone}</a>
    <br />
    E-Mail: <Missing>bestätigte E-Mail-Adresse</Missing>
  </p>
);

export const Imprint = () => (
  <>
    <h1>Impressum</h1>
    <p>Angaben nach § 5 E-Commerce-Gesetz und Offenlegung nach § 25 Mediengesetz.</p>
    <h2>Medieninhaber und Diensteanbieter</h2>
    {contact}
    <h2>Beruf und Kammer</h2>
    <p>
      Berufsbezeichnung: Facharzt für Augenheilkunde und Optometrie, verliehen in{" "}
      <Missing>Staat, in dem die Berufsbezeichnung verliehen wurde, Titel bestätigen</Missing>
    </p>
    <p>Mitglied der Ärztekammer für Wien.</p>
    <p>
      Es gilt das Ärztegesetz 1998, abrufbar unter{" "}
      <a href="https://www.ris.bka.gv.at" target="_blank" rel="noreferrer">
        ris.bka.gv.at
      </a>
      .
    </p>
    <h2>Umsatzsteuer</h2>
    <p>
      <Missing>UID-Nummer, falls vorhanden</Missing>
    </p>
    <h2>Zweck der Website</h2>
    <p>Information über die Ordination und Anfrage von Terminen.</p>
  </>
);

export const Privacy = () => (
  <>
    <h1>Datenschutz</h1>
    <h2>Wer verantwortlich ist</h2>
    {contact}
    <h2>Wenn Sie das Formular absenden</h2>
    <p>
      Wir erhalten Ihren Namen, Ihre Telefonnummer und Ihre bevorzugte Tageszeit. Wir verwenden diese Angaben nur, um Sie
      wegen eines Termins zurückzurufen (Art. 6 Abs. 1 lit. b DSGVO). Bitte schreiben Sie uns auf diesem Weg nichts über
      Ihre Beschwerden.
    </p>
    <p>
      <Missing>Dienst, der die Anfragen zustellt, und Dauer der Speicherung</Missing>
    </p>
    <h2>Wenn Sie die Website aufrufen</h2>
    <p>
      Der Server verarbeitet Ihre IP-Adresse und den Zeitpunkt des Aufrufs, damit die Seite angezeigt wird und sicher läuft
      (Art. 6 Abs. 1 lit. f DSGVO).
    </p>
    <p>
      <Missing>Hosting-Anbieter</Missing>
    </p>
    <h2>Links zu Google</h2>
    <p>
      Wir laden keine Inhalte von Google. Erst wenn Sie auf die Bewertungen oder die Route klicken, öffnen Sie Google Maps.
      Dort gelten die Datenschutzregeln von Google.
    </p>
    <h2>Ihre Rechte</h2>
    <p>
      Sie können Auskunft, Berichtigung, Löschung, Einschränkung und Übertragung Ihrer Daten verlangen und der Verarbeitung
      widersprechen. Beschwerden nimmt die Österreichische Datenschutzbehörde entgegen:{" "}
      <a href="https://www.dsb.gv.at" target="_blank" rel="noreferrer">
        dsb.gv.at
      </a>
      .
    </p>
  </>
);

export const Cookies = () => (
  <>
    <h1>Cookies</h1>
    <p>Diese Website setzt keine Cookies. Deshalb sehen Sie hier auch kein Cookie-Banner.</p>
    <p>Wir messen keine Besuche und binden keine Werbung ein. Die Schriften liegen auf unserem eigenen Server.</p>
    <p>
      Welche Daten beim Aufruf der Seite anfallen, steht im <a href="/datenschutz">Datenschutz</a>.
    </p>
  </>
);

export const NotFound = () => (
  <>
    <h1>Diese Seite gibt es nicht</h1>
    <p>
      <a href="/">Zur Startseite</a> oder rufen Sie uns an: <a href={site.phoneHref}>{site.phone}</a>
    </p>
  </>
);
