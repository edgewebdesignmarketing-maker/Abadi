import { googleUrl, site } from "../site";

const STAR = "M10 1.500l2.630 5.330 5.880.850-4.250 4.150 1 5.850L10 14.920l-5.260 2.760 1-5.850L1.490 7.680l5.880-.850z";

function Stars({ value }: { value: number }) {
  const row = [0, 1, 2, 3, 4].map((i) => (
    <g key={i} transform={`translate(${i * 20})`}>
      <path d={STAR} style={{ animationDelay: `${700 + i * 90}ms` }} />
    </g>
  ));
  return (
    <svg className="stars" viewBox="0 0 100 20" width="100" height="20" aria-hidden="true">
      <clipPath id="stars-filled">
        <rect width={value * 20} height="20" />
      </clipPath>
      <g className="stars__empty">{row}</g>
      <g className="stars__filled" clipPath="url(#stars-filled)">{row}</g>
    </svg>
  );
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z" />
      <path fill="#4285F4" d="M46.980 24.550c0-1.570-.150-3.090-.380-4.550H24v9.020h12.940c-.580 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z" />
      <path fill="#FBBC05" d="M10.530 28.590c-.480-1.450-.760-2.990-.760-4.590s.270-3.140.760-4.590l-7.980-6.190C.920 16.460 0 20.120 0 24c0 3.880.920 7.540 2.560 10.780l7.970-6.190z" />
      <path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z" />
    </svg>
  );
}

export function GoogleRating() {
  const value = site.rating.value.toLocaleString("de-AT");
  return (
    <a className="rating" href={googleUrl} target="_blank" rel="noreferrer">
      <GoogleLogo />
      <strong>{value}</strong>
      <span className="visually-hidden">von 5 Sternen bei</span>
      <Stars value={site.rating.value} />
      <span>{site.rating.count} Rezensionen</span>
      <span className="visually-hidden">auf Google</span>
    </a>
  );
}
