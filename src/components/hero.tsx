import { site } from "../site";
import { CallButton } from "./call-button";
import { GoogleRating } from "./google-rating";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__photo">
        <img
          src="/images/team-1400.webp"
          srcSet="/images/team-700.webp 700w, /images/team-1400.webp 1400w"
          sizes="100vw"
          width="1400"
          height="768"
          alt="Dr. Ahmad Abadi mit vier Mitarbeiterinnen in der Ordination"
          fetchPriority="high"
        />
      </div>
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
