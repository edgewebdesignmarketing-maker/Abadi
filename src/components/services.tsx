/** From the practice's own website, abadi.at, read on 22 December 2026. */
const services = [
  ["Brillenbestimmung", "Wir messen, wie gut Sie in der Ferne und in der Nähe sehen."],
  ["Kontaktlinsen", "Untersuchung, Anpassung und Kontrolle im eigenen Kontaktlinseninstitut."],
  ["Gesichtsfeldmessung", "Sie zeigt, ob Ihnen am Rand Ihres Blickfelds etwas entgeht."],
  ["Vorsorge bei Diabetes", "Wir kontrollieren, ob der Diabetes Ihre Netzhaut verändert."],
  ["Laserbehandlung", "Dr. Abadi ist auf Laserbehandlungen der Makula und der Netzhaut spezialisiert."],
  ["Kinderaugen und Schielen", "Eltern-Kind-Pass-Untersuchung, Früherkennung von Sehschwäche und Behandlung von Schielen."],
  ["Führerschein-Begutachtung", "Wir prüfen Ihre Augen und auch, wie gut Sie in der Dämmerung sehen."],
];

export function Services() {
  return (
    <section className="services" id="leistungen">
      <div className="container services__grid">
        <div className="services__head">
          <h2 data-reveal="">Was wir untersuchen und behandeln</h2>
          <p data-reveal="">Sie wissen nicht, was Sie brauchen? Rufen Sie an und beschreiben Sie, was Ihnen auffällt.</p>
        </div>
        <dl>
          {services.map(([name, text]) => (
            <div key={name} className="services__item" data-reveal="">
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
