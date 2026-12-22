import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "../site";

type Status = "idle" | "sending" | "sent" | "failed" | "unconnected";
type Errors = { name?: string; phone?: string };

const times = ["Vormittag", "Nachmittag", "Egal"];

export function AppointmentForm() {
  // Stays off until the script runs, so a name or number never ends up in the address bar.
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => setReady(true), []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
    const found: Errors = {};
    if (!data.name.trim()) found.name = "Bitte tragen Sie Ihren Namen ein.";
    if (data.phone.replace(/\D/g, "").length < 6) found.phone = "Bitte tragen Sie Ihre ganze Telefonnummer ein.";
    setErrors(found);
    setStatus("idle");
    const first = Object.keys(found)[0];
    if (first) return form.current!.querySelector<HTMLInputElement>(`[name=${first}]`)!.focus();
    if (!site.formEndpoint) return setStatus("unconnected");

    setStatus("sending");
    try {
      const response = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.current!.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const field = (name: "name" | "phone", label: string, type: string, autoComplete: string) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <p className="field__error" id={`${name}-error`}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  const call = <a href={site.phoneHref}>{site.phone}</a>;

  return (
    <form ref={form} className="form" method="post" noValidate onSubmit={submit}>
      {field("name", "Ihr Name", "text", "name")}
      {field("phone", "Ihre Telefonnummer", "tel", "tel")}
      <fieldset className="field">
        <legend>Wann passt es Ihnen am besten?</legend>
        <div className="choices">
          {times.map((time) => (
            <label key={time}>
              <input type="radio" name="time" value={time} defaultChecked={time === "Egal"} />
              <span>{time}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="form__privacy">
        Wir verwenden Ihre Angaben nur für den Rückruf. Mehr dazu im <a href="/datenschutz">Datenschutz</a>.
      </p>
      <button className="btn btn--primary" type="submit" disabled={!ready || status === "sending"}>
        {status === "sending" ? "Wird gesendet" : "Um Rückruf bitten"}
      </button>
      <noscript>
        <p>Das Formular braucht JavaScript. Telefonisch erreichen Sie uns unter {site.phone}.</p>
      </noscript>
      <p className="form__status" role="status">
        {status === "sent" && "Ihre Anfrage ist bei uns. Wir rufen Sie zurück."}
        {status === "failed" && <>Das hat nicht geklappt. Bitte rufen Sie uns an: {call}</>}
        {status === "unconnected" && (
          <>Es wurde nichts gesendet, das Formular ist noch nicht verbunden. Bitte rufen Sie uns an: {call}</>
        )}
      </p>
    </form>
  );
}
