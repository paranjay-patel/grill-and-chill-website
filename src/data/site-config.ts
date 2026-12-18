export const RESTAURANT = {
  name: "Grill & Chill",
  tagline: "Flame • Tandoor • Wok",
  phone: "+918980356776",
  displayPhone: "+91 89803 56776",
  email: "grillandchill4321@gmail.com",
  instagram: "https://www.instagram.com/grill.and.chill_/",
  instagramHandle: "@grill.and.chill_",
  swiggyUrl: "https://www.swiggy.com/city/surat/grill-and-chill-piplod-rest1492850",
  googleReviewLink: "https://share.google/0E6jicH0EZ0CzsQ3f",
  mapsLink:
    "https://www.google.com/maps/place/Grill+%26+Chill/@21.146208,72.759325,15z/data=!4m6!3m5!1s0x3be0527f87e48501:0xcce1104d05e07735!8m2!3d21.146208!4d72.759325!16s%2Fg%2F11c6t0k6d4",
  location: "Magdalla, Surat",
  address:
    "Grill & Chill, Near VR Mall, Magdalla, Dumas Road, Surat, Gujarat 395007",
  shortAddress: "Near VR Mall, Magdalla, Dumas Road, Surat",
  timings: "11:00 AM – 4:00 PM & 6:00 PM – 11:00 PM (Daily)",
  timingsDisplay: "11 AM–4 PM & 6–11 PM",
  fssai: "20725031003236",
  parcelNote: "Parcel charge ₹10 per container",
  est: "EST. 2019",
  whatsappMessage: "Hi, I want to order from Grill & Chill"
};

export const RESTAURANT_PHONE_DIGITS = RESTAURANT.phone.replace(/\D/g, "");
export const RESTAURANT_WHATSAPP_LINK = `https://wa.me/${RESTAURANT_PHONE_DIGITS}?text=${encodeURIComponent(RESTAURANT.whatsappMessage)}`;
export const RESTAURANT_PHONE_LINK = `tel:${RESTAURANT.phone}`;
export const RESTAURANT_EMAIL_LINK = `mailto:${RESTAURANT.email}`;
