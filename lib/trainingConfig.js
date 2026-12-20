/** Shared constants for the NexCraft training center. Single source of truth. */

export { SITE_URL } from "@/lib/seo";

export const CONTACT = {
  phoneDisplay: "+91 87785 85263",
  phoneTel: "+918778585263",
  whatsapp: "918778585263",
  email: "nexcrafttech@gmail.com",
  addressLine: "17/6 Bharathiyar Street, MGR Nagar, Chennai, Tamil Nadu 600078",
  mapsUrl:
    "https://maps.google.com/?q=17/6+Bharathiyar+Street,+MGR+Nagar,+Chennai+600078",
};

export const DELIVERY = {
  modes: [
    { id: "online", label: "Online", detail: "Live classes on Google Meet" },
    { id: "offline", label: "Offline", detail: "At our Chennai center" },
  ],
  batches: [
    { id: "weekday", label: "Weekday" },
    { id: "weekend", label: "Weekend" },
  ],
  duration: "2–3 months",
};

export const CATEGORIES = [
  {
    id: "software-ai",
    label: "Software, AI & Data",
    blurb: "Software engineering, AI, data and cloud tracks for IT careers.",
  },
  {
    id: "design-engineering",
    label: "CAD, CAM & Civil Design",
    blurb: "Drafting, modelling and BIM tracks for engineering and architecture careers.",
  },
];

export function whatsappLink(text) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}
