import { site } from "../site";
import { CallButton } from "./call-button";
import { GoogleRating } from "./google-rating";

export function Hero() {
  return (
    <section className="hero">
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
      <div className="container">
        <div className="stage">
          <p className="stage__fact">
            <strong>{site.insurance}</strong>
            Bringen Sie bitte Ihre <span>e-card</span> mit.
          </p>
          <img
            className="stage__team"
            src="/images/team-1370.webp"
            srcSet="/images/team-760.webp 760w, /images/team-1370.webp 1370w"
            sizes="(max-width: 60rem) 100vw, 760px"
            width="1370"
            height="730"
            alt="Dr. Ahmad Abadi mit vier Mitarbeiterinnen seiner Ordination"
            fetchPriority="high"
          />
          <p className="stage__fact">
            <strong>Vier Sprachen</strong>
            Deutsch, Englisch, Arabisch und Persisch.
          </p>
        </div>
      </div>
    </section>
  );
}
