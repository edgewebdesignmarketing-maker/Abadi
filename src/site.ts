/** Facts about the practice, copied from its Google Business Profile. */
export const site = {
  name: "Dr. Med. Univ. Ahmad Abadi",
  street: "Wiedner Hauptstraße 135",
  postalCode: "1050",
  city: "Wien",
  /** Dialled from Vienna. Google shows +43 1 5452151. */
  phone: "01\u00a0545\u00a021\u00a051",
  phoneHref: "tel:+4315452151",
  /** Read from Google on 22 December 2026. Update both together. */
  rating: { value: 4.2, count: 103 },
};

export const title = "Augenarzt in 1050 Wien | Dr. Ahmad Abadi";
export const description =
  "Augenarzt Dr. Ahmad Abadi, Wiedner Hauptstraße 135, 1050 Wien. Termin telefonisch unter 01 545 21 51 oder über das Formular anfragen.";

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
