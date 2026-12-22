export function About() {
  return (
    <section className="about" id="ueber-uns">
      <div className="container about__grid">
        <div className="photo" data-reveal="">
          <img
            className="about__photo"
            src="/images/untersuchungsraum.webp"
            width="765"
            height="1020"
            loading="lazy"
            alt="Untersuchungsraum mit schwarzem Patientenstuhl, Sehzeichenprojektor und Spaltlampe"
          />
        </div>
        <div className="about__text">
          <h2 data-reveal="">Ihre Augenordination in Margareten</h2>
          <p data-reveal="">
            Dr. med. univ. Ahmad Abadi ist Facharzt für Augenheilkunde und Optometrie. Seine Fachausbildung machte er an der
            Universitäts-Augenklinik des AKH Wien, Facharzt ist er seit 1996.
          </p>
          <p data-reveal="">In der Ordination sprechen wir Deutsch, Englisch, Arabisch und Persisch.</p>
          <h3 data-reveal="">Das nehmen Sie zum Termin mit</h3>
          <ul className="about__list">
            <li data-reveal="">Ihre e-card</li>
            <li data-reveal="">Ihre Brille oder Ihren Kontaktlinsenpass</li>
            <li data-reveal="">Befunde und eine Liste Ihrer Medikamente</li>
          </ul>
          <p data-reveal="">
            Pupillentropfen lassen Sie einige Stunden unscharf sehen. Kommen Sie deshalb lieber ohne Auto.
          </p>
        </div>
      </div>
    </section>
  );
}
