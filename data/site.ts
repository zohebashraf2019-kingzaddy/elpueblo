/** Business details in one place. Change them here and every page updates. */
export const site = {
  name: "El Pueblo Bakery",
  // TO CONFIRM: Facebook and the bakery's own box labels say "600 C N Wells Ave".
  street: "600 N Wells Ave",
  city: "Reno",
  state: "NV",
  zip: "89512",
  phone: "(775) 440-9550",
  tel: "+17754409550",
  instagramHandle: "@el_pueblo_bakery_rno",
  links: {
    instagram: "https://www.instagram.com/el_pueblo_bakery_rno/",
    facebook: "https://www.facebook.com/p/El-pueblo-bakery-61566218205611/",
    facebookReviews: "https://www.facebook.com/profile.php?id=61566218205611&sk=reviews",
    googleReviews: "https://share.google/bujl7puLuSS6YTBbh",
    yelp: "https://www.yelp.com/biz/el-pueblo-bakery-reno-2",
    directions: "https://www.google.com/maps/dir/?api=1&destination=El+Pueblo+Bakery%2C+600+N+Wells+Ave%2C+Reno%2C+NV+89512",
    mapEmbed: "https://www.google.com/maps?q=El+Pueblo+Bakery,+600+N+Wells+Ave,+Reno,+NV+89512&z=16&output=embed",
  },
  credit: { show: true, label: "Nexora Digital LLC", url: "https://www.nexoradigital.live" },
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");
