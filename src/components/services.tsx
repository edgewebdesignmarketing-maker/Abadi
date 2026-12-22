import { Missing } from "./missing";

/** Taken from public directories and the equipment in the practice photos. To be confirmed by the practice. */
const services = [
  ["Sehtest und Brillenbestimmung", "Wir messen, wie gut Sie in der Ferne und in der Nähe sehen."],
  ["Untersuchung an der Spaltlampe", "Der Arzt sieht Hornhaut und Linse stark vergrößert."],
  ["Gesichtsfeldmessung", "Sie zeigt, ob Ihnen am Rand Ihres Blickfelds etwas entgeht."],
  ["Laserbehandlung", "Ob ein Laser für Sie infrage kommt, bespricht der Arzt vorher mit Ihnen."],
  ["Schielbehandlung und Sehschulung", "Für Augen, die nicht gut zusammenarbeiten."],
  ["Nachkontrolle", "Wir schauen, wie Ihr Auge nach einer Behandlung heilt."],
];

export function Services() {
  return (
    <section className="services" id="leistungen">
      <div className="container services__grid">
        <div className="services__head">
          <h2>Was wir untersuchen und behandeln</h2>
          <p>Sie wissen nicht, was Sie brauchen? Rufen Sie an und beschreiben Sie, was Ihnen auffällt.</p>
          <p>
            <Missing>Leistungen von der Ordination bestätigen lassen</Missing>
          </p>
        </div>
        <dl>
          {services.map(([name, text]) => (
            <div key={name} className="services__item">
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
