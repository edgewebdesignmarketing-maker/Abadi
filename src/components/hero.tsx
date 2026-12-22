import { site } from "../site";
import { CallButton } from "./call-button";
import { GoogleRating } from "./google-rating";

export function Hero() {
  return (
    <section className="hero">
      <picture className="hero__photo">
        <source media="(max-width: 40rem)" srcSet="/images/ordination-phone.webp" width="635" height="760" />
        <img
          src="/images/ordination-1600.webp"
          width="1600"
          height="962"
          alt="Untersuchungsraum mit Spaltlampe und Patientenstuhl in der Ordination Dr. Abadi"
          fetchPriority="high"
        />
      </picture>
      <p className="hero__note">FOTO: Team, quer, ab 2000 px Breite</p>
      <div className="container hero__text">
        <GoogleRating />
        <h1>
          <span className="hero__trade">Augenarzt in Wien</span> <span className="hero__name">Dr.&nbsp;Ahmad Abadi</span>
        </h1>
        <p className="hero__lead">
          Augenordination in der Wiedner Hauptstraße 135, 1050&nbsp;Wien. <br />
          Rufen Sie an und vereinbaren Sie Ihren Termin.
        </p>
        <CallButton id="anrufen" label={site.phone} />
      </div>
    </section>
  );
}
