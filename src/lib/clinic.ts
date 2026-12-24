export const clinic = {
  name: "Dr. Upadhyay Hair Clinic",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://drupadhyayhairclinic.com",
  city: "Gorakhpur",
  phoneDisplay: "+91 99197 22227",
  phoneHref: "tel:+919919722227",
  whatsappHref:
    "https://wa.me/919919722227?text=" +
    encodeURIComponent(
      "Hello, I would like to book an appointment at Dr. Upadhyay Hair Clinic."
    ),
  address:
    "Buddha Vihar, near Vardayani Hospital, Buddh Vihar Part A, Taramandal, Gorakhpur, Uttar Pradesh 273016",
  hours: "Monday to Saturday, 10:00 AM to 7:00 PM",
  closed: "Sunday closed",
  rating: "4.7",
  reviewCount: "345",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Dr. Upadhyay Hair Clinic Hair Doctor Taramandal Gorakhpur"
    ),
  mapsEmbed:
    "https://maps.google.com/maps?q=" +
    encodeURIComponent(
      "Dr. Upadhyay Hair Clinic Hair Doctor, Buddha Vihar, Taramandal, Gorakhpur"
    ) +
    "&t=&z=16&ie=UTF8&iwloc=&output=embed",
  socials: {
    instagram: "https://www.instagram.com/drupadhyay.gorakhpur",
    facebook: "https://www.facebook.com/share/1Vyius8Zaq/",
    youtube: "https://www.youtube.com/@drupadhyaygorakhpur",
  },
} as const;
