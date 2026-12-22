/** Facts about the practice, copied from its Google Business Profile and its own website, abadi.at. */
export const site = {
  /** Launch switch: set the final domain and true. Removes noindex, adds canonical links and the sitemap. */
  live: false,
  url: "",
  /** Address that receives the appointment form as JSON. Empty: the form says so and points to the phone. */
  formEndpoint: "",
  name: "Dr. Med. Univ. Ahmad Abadi",
  street: "Wiedner Hauptstraße 135",
  postalCode: "1050",
  city: "Wien",
  /** Dialled from Vienna. Google shows +43 1 5452151. */
  phone: "01\u00a0545\u00a021\u00a051",
  phoneHref: "tel:+4315452151",
  /** From abadi.at, read on 22 December 2026, like the hours, insurance and VAT number. */
  email: "augenarzt@abadi.at",
  vatId: "ATU62586927",
  insurance: "Alle Kassen und privat",
  hours: [
    ["Montag", "10:30 bis 18:00"],
    ["Dienstag", "08:00 bis 14:00"],
    ["Mittwoch", "10:30 bis 18:00"],
    ["Donnerstag", "08:00 bis 12:30, 14:00 bis 18:00"],
    ["Freitag", "08:00 bis 14:00"],
  ],
  /** Read from Google on 22 December 2026. Update both together. */
  rating: { value: 4.2, count: 103 },
};

const query = encodeURIComponent(`${site.name}, ${site.street}, ${site.postalCode} ${site.city}`);
export const googleUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: site.name,
  telephone: "+43 1 5452151",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: "AT",
  },
};
