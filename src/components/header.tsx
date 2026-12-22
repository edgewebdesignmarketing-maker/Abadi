import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/#ueber-uns", label: "Über uns" },
  { href: "/#kontakt", label: "Kontakt" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="container header__row">
        <a className="wordmark" href="/">
          Dr. Ahmad Abadi
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Schließen" : "Menü"}
        </button>
        <nav id="menu" className="nav" data-open={open} aria-label="Hauptmenü" onClick={() => setOpen(false)}>
          <ul>
            {links.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--quiet" href="/#termin">
            Termin anfragen
          </a>
        </nav>
      </div>
    </header>
  );
}
