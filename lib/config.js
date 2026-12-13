// ✏️ EDIT YOUR BUSINESS DETAILS HERE
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const biz = {
  name: "KGN Enterprises",
  tagline: "All type LED & LCD TV Service Center",
  addressLines: ["Near Mulani Auto Garage, Opposite Jadhav childran hospital", "Kharadi Road, Chandan Nagar, Pune 411014"],
  addressFull: "KGN Enterprises, Near Mulani Auto Garage, Opposite Jadhav childran hospital, Kharadi Road, Chandan Nagar, Pune 411014",
  email: "kgndths786@gmail.com",
  whatsapp: "9764521694",       // country code + number, no spaces
  phone1: "9764521694",
  phone2: "93733699992",          // ⚠️ this has 11 digits - please check and fix
  lat: 18.5565777,
  lng: 73.933207,
  // Opens the Google listing. For the direct "write a review" popup see README step 5.
  mapsUrl: "https://maps.google.com/?cid=3946097756430576165",
  reviewUrl: "https://maps.google.com/?cid=3946097756430576165",
};

export const services = [
  ["LED & LCD TV repair", "Panel, backlight, power board, mainboard and no-display faults on every brand."],
  ["Client site visit", "Can't carry a wall-mounted TV? We come to your home or office in Pune."],
  ["TV selling", "Working LED and LCD TVs at fair prices, checked before sale."],
  ["Old material provider", "Used boards, panels and spare parts for repairers and customers."],
];
