export const churchInfo = {
  name: "Clear Lake AME Church",
  tagline: "Kingdom Building, One Soul at a Time",
  welcome:
    "Clear Lake AME Church is a strong, vibrant ministry of believers who faithfully anticipate what God has in store for our future!",
  mission:
    "We are committed to pursuing our purpose through worship, fellowship, youth programs, outreach initiatives, and Christian Education.",
  pastor: "Rev. Derrick A. Cyprian",
  address: {
    // TODO: confirm street suffix with client — "202 Cyberonics" may be "202 Cyberonics Blvd"
    street: "202 Cyberonics",
    city: "Houston",
    state: "TX",
    zip: "77058",
  },
  phone: "(281) 286-2731",
  phoneTel: "+12812862731",
  email: "clearlakeame@yahoo.com",
};

export const serviceTimes = [
  { label: "Sunday Church School", time: "8:30 AM" },
  { label: "Sunday Worship Service", time: "10:00 AM" },
  { label: "Wednesday Bible Study", time: "7:00 PM" },
];

export const givingOptions = [
  {
    label: "PayPal",
    url: "#",
    note: "TODO: confirm PayPal link with client",
  },
  {
    label: "Zelle",
    value: "clearlakeame@yahoo.com",
    note: "Send to clearlakeame@yahoo.com",
  },
  {
    label: "Cash App",
    value: "$ClearLakeAMEChurch",
    note: "Send to $ClearLakeAMEChurch",
  },
  {
    label: "Givelify",
    url: "https://www.givelify.com/",
    note: "Search Clear Lake AME Church",
  },
] as const;

export const ministries = [
  {
    name: "Usher Board",
    description: "Serving members and guests during worship.",
  },
  {
    name: "Women’s Missionary Society",
    description: "Supporting mission work, service, and fellowship.",
  },
  {
    name: "Lay Ministry",
    description: "Supporting the life and work of the local church.",
  },
  {
    name: "Young People’s Department",
    description: "Helping young people grow in faith and service.",
  },
  {
    name: "Adult Music Ministry",
    description: "Leading the church in worship through music.",
  },
  {
    name: "Youth Choir / CLYC",
    description: "Youth voices in worship and fellowship.",
  },
  {
    name: "Praise Dance Ministry",
    description: "Worship and ministry through movement.",
  },
  {
    name: "Sons of Allen",
    description: "Men of the church serving in faith and fellowship.",
  },
];

// Event names from PRD §9.7. Dates are intentionally TBA — do not display old
// dates as current. See §9.7 fallback rules.
export const events: Array<{
  title: string;
  date: string;
  description: string;
}> = [];

// Real-answer FAQs come first; TODO items follow. Homepage shows the first 4;
// the /visit page shows all of them so the client can see what still needs
// confirmation.
export const visitFaqs = [
  {
    question: "What time should I arrive?",
    answer:
      "Sunday Worship begins at 10:00 AM, and Sunday Church School begins at 8:30 AM. We recommend arriving 10–15 minutes early.",
  },
  {
    question: "Where is the church located?",
    answer: "202 Cyberonics, Houston, TX 77058.",
  },
  {
    question: "Is there Church School?",
    answer: "Sunday Church School begins at 8:30 AM.",
  },
  {
    question: "How can I request prayer?",
    answer:
      "You can send a prayer request through the Prayer Request page, and someone from the church will receive it.",
  },
  {
    question: "Where do I park?",
    answer: "TODO: confirm parking instructions with the church.",
    isTodo: true,
  },
  {
    question: "Is there childcare or youth programming during service?",
    answer: "TODO: confirm childcare and youth options with the church.",
    isTodo: true,
  },
  {
    question: "How long is the service?",
    answer: "TODO: confirm typical service length with the church.",
    isTodo: true,
  },
  {
    question: "What should I wear?",
    answer:
      "TODO: confirm with the church whether dress guidance should be listed.",
    isTodo: true,
  },
  {
    question: "Is the building accessible?",
    answer: "TODO: confirm accessibility details with the church.",
    isTodo: true,
  },
];

// Confirmed by current clame.org/contact-us page.
export const associateMinisters = [
  { name: "Rev. Mona Sams" },
  { name: "Rev. Keri Crump" },
  { name: "Rev. Drusilla O’Brien" },
  { name: "Rev. Bettye Palmer", note: "Retired" },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Visit", href: "/visit" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Give", href: "/give" },
];

export const fullAddress = `${churchInfo.address.street}, ${churchInfo.address.city}, ${churchInfo.address.state} ${churchInfo.address.zip}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  fullAddress
)}`;
