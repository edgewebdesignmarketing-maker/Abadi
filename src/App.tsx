import { type ReactElement, useEffect } from "react";
import { About } from "./components/about";
import { CallBar } from "./components/call-bar";
import { Contact } from "./components/contact";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { Services } from "./components/services";
import { Cookies, Imprint, NotFound, Privacy } from "./legal";
import { revealOnScroll } from "./reveal";

type Page = { title: string; description: string; content: ReactElement };

const text = (content: ReactElement) => <article className="container legal">{content}</article>;

export const pages: Record<string, Page> = {
  "/": {
    title: "Augenarzt in 1050 Wien | Dr. Ahmad Abadi",
    description:
      "Augenarzt Dr. Ahmad Abadi, Wiedner Hauptstraße 135, 1050 Wien. Termin telefonisch unter 01 545 21 51 oder über das Formular anfragen.",
    content: (
      <>
        <Hero />
        <Services />
        <About />
        <Contact />
      </>
    ),
  },
  "/impressum": {
    title: "Impressum | Dr. Ahmad Abadi",
    description: "Impressum der Augenordination Dr. Ahmad Abadi, Wiedner Hauptstraße 135, 1050 Wien.",
    content: text(<Imprint />),
  },
  "/datenschutz": {
    title: "Datenschutz | Dr. Ahmad Abadi",
    description: "Welche Daten die Augenordination Dr. Ahmad Abadi über diese Website verarbeitet und welche Rechte Sie haben.",
    content: text(<Privacy />),
  },
  "/cookies": {
    title: "Cookies | Dr. Ahmad Abadi",
    description: "Die Website der Augenordination Dr. Ahmad Abadi setzt keine Cookies.",
    content: text(<Cookies />),
  },
};

export const notFound: Page = {
  title: "Seite nicht gefunden | Dr. Ahmad Abadi",
  description: "Diese Seite gibt es nicht.",
  content: text(<NotFound />),
};

export default function App({ path }: { path: string }) {
  useEffect(revealOnScroll, []);

  return (
    <>
      <a className="skip" href="#inhalt">
        Zum Inhalt springen
      </a>
      <Header />
      <main id="inhalt" tabIndex={-1}>
        {(pages[path] ?? notFound).content}
      </main>
      <Footer />
      {path === "/" && <CallBar />}
    </>
  );
}
