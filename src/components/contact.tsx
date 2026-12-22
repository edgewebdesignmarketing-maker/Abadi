import { googleUrl, site } from "../site";
import { AppointmentForm } from "./appointment-form";

export function Contact() {
  return (
    <section className="contact">
      <div className="container contact__grid">
        <div id="termin" className="contact__form">
          <h2 data-reveal="">Wir rufen Sie wegen Ihres Termins zurück</h2>
          <AppointmentForm />
        </div>
        <div id="kontakt" className="contact__info">
          <div className="photo" data-reveal="">
            <img
              src="/images/eingang.webp"
              width="568"
              height="690"
              loading="lazy"
              alt="Glastür am Hauseingang Wiedner Hauptstraße 135"
            />
          </div>
          <address>
            <strong>
              {site.street}, {site.postalCode}&nbsp;{site.city}
            </strong>
            <a href={googleUrl} target="_blank" rel="noreferrer">
              Route in Google Maps
            </a>
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </address>
          <h3>Ordinationszeiten</h3>
          <dl>
            {site.hours.map(([day, time]) => (
              <div key={day}>
                <dt>{day}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
          <p>Zusätzliche Termine gibt es am Montag- und Mittwochvormittag.</p>
          <p>
            <strong>{site.insurance}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
