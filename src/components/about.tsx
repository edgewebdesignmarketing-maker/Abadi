import { Missing } from "./missing";

export function About() {
  return (
    <section className="about" id="ueber-uns">
      <div className="container about__grid">
        <img
          className="about__photo"
          src="/images/untersuchungsraum.webp"
          width="765"
          height="1020"
          loading="lazy"
          alt="Untersuchungsraum mit schwarzem Patientenstuhl, Sehzeichenprojektor und Spaltlampe"
        />
        <div className="about__text">
          <h2>Ihre Augenordination in Margareten</h2>
          <p>
            Dr. med. univ. Ahmad Abadi ist Augenarzt. Er und sein Team empfangen Sie in der Wiedner Hauptstraße 135.
          </p>
          <p>
            <Missing>Ausbildung und Werdegang von Dr. Abadi, Sprachen, Namen im Team</Missing>
          </p>
          <h3>Das nehmen Sie zum Termin mit</h3>
          <ul className="about__list">
            <li>Ihre e-card</li>
            <li>Ihre Brille oder Ihren Kontaktlinsenpass</li>
            <li>Befunde und eine Liste Ihrer Medikamente</li>
          </ul>
          <p>
            Pupillentropfen lassen Sie einige Stunden unscharf sehen. Kommen Sie deshalb lieber ohne Auto.
          </p>
        </div>
      </div>
    </section>
  );
}
