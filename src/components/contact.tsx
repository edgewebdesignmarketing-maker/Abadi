import { googleUrl, site } from "../site";
import { AppointmentForm } from "./appointment-form";
import { Missing } from "./missing";

export function Contact() {
  return (
    <section className="contact">
      <div className="container contact__grid">
        <div id="termin" className="contact__form">
          <h2>Wir rufen Sie wegen Ihres Termins zurück</h2>
          <AppointmentForm />
        </div>
        <div id="kontakt" className="contact__info">
          <img
            src="/images/eingang.webp"
            width="568"
            height="690"
            loading="lazy"
            alt="Glastür am Hauseingang Wiedner Hauptstraße 135"
          />
          <address>
            <strong>
              {site.street}, {site.postalCode}&nbsp;{site.city}
            </strong>
            <a href={googleUrl} target="_blank" rel="noreferrer">
              Route in Google Maps
            </a>
            <a href={site.phoneHref}>{site.phone}</a>
          </address>
          <dl>
            <dt>Ordinationszeiten</dt>
            <dd>
              <Missing>Zeiten</Missing>
            </dd>
            <dt>Kassen</dt>
            <dd>
              <Missing>Liste der Kassen</Missing>
            </dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
