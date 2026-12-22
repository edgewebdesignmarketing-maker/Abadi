import { useEffect, useState } from "react";
import { site } from "../site";
import { CallButton } from "./call-button";

/** Phones only: appears once the call button in the hero has scrolled away. */
export function CallBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting));
    observer.observe(document.getElementById("anrufen")!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="call-bar" data-shown={shown} inert={!shown}>
      <CallButton label={`Anrufen: ${site.phone}`} />
    </div>
  );
}
