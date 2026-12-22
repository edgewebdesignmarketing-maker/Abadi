import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { CallBar } from "./components/call-bar";

export default function App() {
  return (
    <>
      <a className="skip" href="#inhalt">
        Zum Inhalt springen
      </a>
      <Header />
      <main id="inhalt">
        <Hero />
      </main>
      <CallBar />
    </>
  );
}
