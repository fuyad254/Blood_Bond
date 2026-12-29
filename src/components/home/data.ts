export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export const COMPATIBILITY: Record<
  BloodGroup,
  { donateTo: BloodGroup[]; receiveFrom: BloodGroup[] }
> = {
  "O-": {
    donateTo: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
    receiveFrom: ["O-"],
  },
  "O+": {
    donateTo: ["O+", "A+", "B+", "AB+"],
    receiveFrom: ["O-", "O+"],
  },
  "A-": {
    donateTo: ["A-", "A+", "AB-", "AB+"],
    receiveFrom: ["O-", "A-"],
  },
  "A+": {
    donateTo: ["A+", "AB+"],
    receiveFrom: ["O-", "O+", "A-", "A+"],
  },
  "B-": {
    donateTo: ["B-", "B+", "AB-", "AB+"],
    receiveFrom: ["O-", "B-"],
  },
  "B+": {
    donateTo: ["B+", "AB+"],
    receiveFrom: ["O-", "O+", "B-", "B+"],
  },
  "AB-": {
    donateTo: ["AB-", "AB+"],
    receiveFrom: ["O-", "A-", "B-", "AB-"],
  },
  "AB+": {
    donateTo: ["AB+"],
    receiveFrom: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
  },
};

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create your donor profile",
    description:
      "Share your blood group, location, and availability in a few minutes. Your details stay private until you choose to respond.",
    icon: "UserPlus",
  },
  {
    step: "02",
    title: "Discover nearby requests",
    description:
      "Search verified requests by blood group and distance, or get notified when someone nearby needs your exact match.",
    icon: "Search",
  },
  {
    step: "03",
    title: "Connect and save a life",
    description:
      "Coordinate directly with the requester or a local blood bank, show up for your appointment, and log your donation.",
    icon: "HeartHandshake",
  },
] as const;

export const WHY_DONATE = [
  {
    title: "Saves up to three lives",
    description:
      "One whole-blood donation can be separated into red cells, plasma, and platelets to help multiple patients.",
    icon: "HeartPulse",
  },
  {
    title: "Supports emergencies",
    description:
      "Accidents, surgeries, and maternal care depend on blood that is already on hand when every second counts.",
    icon: "Siren",
  },
  {
    title: "Helps your community",
    description:
      "Blood cannot be manufactured. Every donor is part of a local network that keeps hospitals supplied.",
    icon: "Users",
  },
  {
    title: "Free and rewarding",
    description:
      "Donating is completely safe, takes about an hour, and gives you a genuine sense of purpose.",
    icon: "Sparkles",
  },
] as const;

export const ELIGIBILITY_CHECKLIST = [
  {
    title: "Age 18 to 65 years",
    description: "First-time donors are usually between 18 and 60, with repeat donors up to 65.",
  },
  {
    title: "Weight at least 50 kg (110 lb)",
    description: "A minimum body weight helps ensure a safe donation volume.",
  },
  {
    title: "Good general health",
    description: "No fever, active infection, or untreated chronic condition on donation day.",
  },
  {
    title: "Hemoglobin within normal range",
    description: "At least 12.5 g/dL for most donors, checked with a quick finger-prick test.",
  },
  {
    title: "No recent tattoo or piercing",
    description: "Wait 3–6 months after a tattoo or non-sterile piercing, per local guidelines.",
  },
  {
    title: "At least 8 weeks between donations",
    description: "Give your body time to rebuild healthy red blood cell levels.",
  },
] as const;

export const MYTHS_VS_FACTS = [
  {
    myth: "Donating blood is painful and takes hours.",
    fact: "Most donors feel only a brief pinch at the needle site. The donation itself takes 8–12 minutes, with registration and rest bringing the visit to about an hour.",
  },
  {
    myth: "You can catch an infection by donating.",
    fact: "Every collection uses a brand-new, sterile, single-use needle and bag. Blood centers follow strict sterilization and screening protocols.",
  },
  {
    myth: "People with O- blood can receive from anyone.",
    fact: "O- is the universal donor, not the universal recipient. O- donors can only receive O- blood; AB+ recipients can receive from every group.",
  },
  {
    myth: "Donating weakens your immune system.",
    fact: "A healthy adult replaces the donated plasma volume within hours and red cells within weeks. Routine donation does not increase illness risk.",
  },
] as const;

export const FAQS = [
  {
    question: "How often can I donate whole blood?",
    answer:
      "Most healthy donors can give whole blood every 8 weeks (56 days), with at least 3–4 donations per year. Platelet and plasma donation schedules differ—follow your local blood center's guidance.",
  },
  {
    question: "What should I do before and after donating?",
    answer:
      "Eat a balanced meal, drink plenty of water, and get a good night's sleep. Afterward, rest for 10–15 minutes, keep hydrating, and avoid heavy exercise or alcohol for the rest of the day.",
  },
  {
    question: "Is there any cost to donate or join BloodBridge?",
    answer:
      "No. Joining BloodBridge and donating blood through partner centers is completely free. BloodBridge simply helps connect willing donors with verified requests.",
  },
  {
    question: "How do I know my information is safe?",
    answer:
      "Your contact details are only shared with a requester or blood bank after you choose to respond to a specific request. We never sell donor data.",
  },
  {
    question: "Can I donate if I take medication?",
    answer:
      "Many common medications, such as vitamins and routine blood pressure drugs, do not prevent donation. Some prescriptions do—check with your blood center or physician before your visit.",
  },
] as const;

export const CONTACT_INFO = [
  {
    label: "Email us",
    value: "hello@bloodbridge.org",
    href: "mailto:hello@bloodbridge.org",
    icon: "Mail",
  },
  {
    label: "Call the helpline",
    value: "+1 (800) 555-0199",
    href: "tel:+18005550199",
    icon: "Phone",
  },
  {
    label: "Visit our office",
    value: "120 Wellness Ave, Suite 400, Springfield",
    href: undefined,
    icon: "MapPin",
  },
  {
    label: "Support hours",
    value: "Mon – Sat, 8:00 AM – 6:00 PM",
    href: undefined,
    icon: "Clock",
  },
] as const;

export const FOOTER_LINKS = {
  explore: [
    { label: "Search Donors", href: "/search" },
    { label: "Join as Donor", href: "/register" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Compatibility Chart", href: "#compatibility" },
  ],
  resources: [
    { label: "Eligibility Check", href: "#eligibility" },
    { label: "Myths vs Facts", href: "#myths" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact Us", href: "#contact" },
  ],
} as const;
