// Single place to edit clinic details.
// All visible copy (English / Tamil / Urdu) lives in lib/i18n.ts.
export const site = {
  name: "Madina Health & Wellness Centre",
  tagline: "Supporting holistic ways of healing.",
  url: "https://madinahealtheducation.com",
  whatsapp: "919884527003", // WhatsApp bookings, international format, digits only
  phone: "+919884527003", // for tel: links (click-to-call)
  phoneDisplay: "+91 98845 27003",
  email: "madinahijamachennai@gmail.com",
  address: ["No.21, Muhammed Hussain Khan Lane,", "Dr. Besant Road, Royapettah,", "Chennai – 600 014"],
  // Clinic pin from the client's Google Maps link (used for the map embed and structured data)
  geo: { lat: 13.0526793, lng: 80.2717298 },
  mapsUrl: "https://www.google.com/maps/place/Madina+Health+%26+Wellness+Centre+%7C+Cupping+%26+Acupressure/@13.0526845,80.2691549,1059m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a526626a50daa3b:0x221f7ff64067cb2e!8m2!3d13.0526793!4d80.2717298!16s%2Fg%2F11c2pwt6s4",
  instagram: "", // TODO(client): Instagram profile URL (icon is hidden while empty)
  youtube: "https://www.youtube.com/@madinahijama7124",
  facebook: "https://www.facebook.com/profile.php?id=100071791502790",
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const stats = [
  { value: 6000, suffix: "+" },
  { value: 4.8, suffix: "★", decimals: 1 },
  { value: 12, suffix: "" },
  { value: 5, suffix: "k+" },
];

export const serviceIcons = ["salad", "leaf", "hands", "cupping"] as const;
export const courseIcons = ["leaf", "hands", "salad", "flower", "cupping"] as const;
