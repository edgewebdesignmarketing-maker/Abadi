import { site } from "../site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <p>
          <strong>{site.name}</strong>
          <br />
          Augenarzt
          <br />
          {site.street}, {site.postalCode}&nbsp;{site.city}
        </p>
        <a className="footer__phone" href={site.phoneHref}>
          {site.phone}
        </a>
        <ul>
          <li>
            <a href="/impressum">Impressum</a>
          </li>
          <li>
            <a href="/datenschutz">Datenschutz</a>
          </li>
          <li>
            <a href="/cookies">Cookies</a>
          </li>
          <li>
            Web:{" "}
            <a href="https://edgeweb.sk" target="_blank" rel="noreferrer">
              edgeweb.sk
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
