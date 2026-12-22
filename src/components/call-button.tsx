import { site } from "../site";

/** The dark ring around the receiver opens on hover, like a pupil in the dark. */
export function CallButton({ label, id }: { label: string; id?: string }) {
  return (
    <a className="call" id={id} href={site.phoneHref}>
      <span className="call__icon">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.620 10.790a15.150 15.150 0 0 0 6.590 6.590l2.200-2.200a1 1 0 0 1 1.020-.240 11.400 11.400 0 0 0 3.570.570 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.200 2.450.570 3.570a1 1 0 0 1-.250 1.020z"
          />
        </svg>
      </span>
      <span className="call__label">{label}</span>
    </a>
  );
}
