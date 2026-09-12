import bishopImage from "../assets/images/leadership/bishop-david-oyedepo.jpg";
import pastorMichealImage from "../assets/images/leadership/pastor-micheal.jpg";
import eventYouthAlive from "../assets/images/events/youth-alive-congress.jpg";
import eventExemption from "../assets/images/events/covenant-day-of-exemption.jpg";
import eventEncounter from "../assets/images/events/night-of-encounter.jpg";

/* ------------------------------------------------------------------
   Living Faith Church Iworoko — Central content layer
   Real church details: update here only.
------------------------------------------------------------------- */

export const church = {
  name: "Living Faith Church",
  fullName: "Living Faith Church (Winners Chapel) Iworoko",
  branch: "Iworoko",
  network: "Winners Chapel",
  tagline: "Come and experience God like never before",
  description:
    "A faith-based, word-driven commission dedicated to the liberation of mankind through the preaching of the word of faith.",
  location: "M67Q+R33, Ado - Iworoko - Ifaki Rd, Ado Ekiti 360102, Ekiti State, Nigeria",
  locationShort: "Ado Ekiti, Ekiti State",
  phoneDisplay: "+234 812 937 4001",
  phoneRaw: "2348129374001",
  email: "info@winnersiworoko.org",
};

export const whatsappLink = (message) =>
  `https://wa.me/${church.phoneRaw}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const whatsappChannel = "https://whatsapp.com/channel/0029Vb8EeZdAu3aTqHxMdA1L";

export const socials = [
  { name: "WhatsApp", href: whatsappLink(), icon: "whatsapp" },
  { name: "Instagram", href: "https://instagram.com/livingfaithchurch", icon: "instagram" },
  { name: "TikTok", href: "https://tiktok.com/@livingfaithchurch", icon: "music" },
  { name: "YouTube", href: "https://youtube.com/@livingfaithchurch", icon: "youtube" },
];

export const serviceTimes = [
  {
    day: "Sunday",
    title: "Covenant Day of Open Doors",
    times: ["1st Service — 7:30 AM", "2nd Service — 9:30 AM"],
    icon: "sun",
    highlight: true,
  },
  {
    day: "Monday — Friday",
    title: "Covenant Hour of Prayer",
    times: ["5:30 AM — 6:30 AM"],
    icon: "handPrayer",
  },
  {
    day: "Wednesday",
    title: "Midweek Service",
    times: ["5:30 PM — 7:00 PM"],
    icon: "book",
  },
];

export const departments = [
  { id: "choir", title: "Choir / Music", subtitle: "Worship & Lead", icon: "music", text: "Leading worship through powerful praise and adoration.", image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85" },
  { id: "ushering", title: "Ushering", subtitle: "Welcome & Serve", icon: "handshake", text: "Welcoming and guiding worshippers with grace.", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85" },
  { id: "children", title: "Children's Church", subtitle: "Learn & Grow", icon: "baby", text: "Nurturing the next generation in faith.", image: "https://images.unsplash.com/photo-1494386346843-e12284507169?auto=format&fit=crop&w=900&q=85" },
  { id: "media", title: "Media / Tech", subtitle: "Amplify & Create", icon: "video", text: "Amplifying the gospel through technology.", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85" },
  { id: "protocol", title: "Protocol", subtitle: "Order & Excellence", icon: "shield", text: "Ensuring decorum and orderliness in service.", image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=900&q=85" },
  { id: "prayer-band", title: "Prayer Band", subtitle: "Seek God", icon: "handPrayer", text: "Interceding for the church and nations.", image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=85" },
  { id: "youth", title: "Youth Ministry", subtitle: "Make an Impact", icon: "zap", text: "Empowering young people for kingdom impact.", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85" },
  { id: "welfare", title: "Welfare", subtitle: "Care & Support", icon: "heart", text: "Caring for the needs of the congregation.", image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=85" },
];

export const leadership = [
  {
    name: "Bishop David O. Oyedepo",
    role: "General Overseer — Living Faith Church Worldwide",
    text: "A man of uncommon faith, Bishop Oyedepo is the visionary behind Winners Chapel, a global ministry impacting millions across nations. His prophetic mandate has birthed a movement of prosperity, healing, and kingdom advancement.",
    image: bishopImage,
  },
  {
    name: "Pastor Micheal",
    role: "Resident Pastor",
    text: "Shepherding the flock at Winners Chapel Iworoko with passion and dedication to the mandate of liberation.",
    image: pastorMichealImage,
  },
];

export const sermons = [
  {
    slug: "the-power-of-faith",
    title: "The Power of Faith",
    speaker: "Bishop David Oyedepo",
    category: "Faith",
    date: "Message",
    duration: "Watch on YouTube",
    href: "https://youtu.be/02BpQ-bB30s",
    videoId: "02BpQ-bB30s",
    image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1400&q=85",
    excerpt: "A message about trusting God and walking confidently in faith.",
  },
  {
    slug: "walking-in-prosperity",
    title: "Walking in Prosperity",
    speaker: "Bishop David Oyedepo",
    category: "Prosperity",
    date: "Message",
    duration: "Watch on YouTube",
    href: "https://youtu.be/yj02x6LxUBQ",
    videoId: "yj02x6LxUBQ",
    image: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=1000&q=85",
    excerpt: "Discovering the covenant of prosperity and taking faithful steps toward it.",
  },
  {
    slug: "divine-health-is-your-right",
    title: "Divine Health is Your Right",
    speaker: "Bishop David Oyedepo",
    category: "Healing",
    date: "Message",
    duration: "Watch on YouTube",
    href: "https://youtu.be/UE4mEm8DcBY",
    videoId: "UE4mEm8DcBY",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85",
    excerpt: "Understanding divine health as the foundation of our redemption in Christ.",
  },
  {
    slug: "dominion-through-the-word",
    title: "Dominion Through the Word",
    speaker: "Bishop David Oyedepo",
    category: "Faith",
    date: "Message",
    duration: "Watch on YouTube",
    href: "https://youtu.be/3AK5CZ8kJGo",
    videoId: "3AK5CZ8kJGo",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=85",
    excerpt: "Learning to respond to every situation with the word of faith instead of fear.",
  },
];

/* Date helpers — upcoming dates are computed so they never go stale */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]}, ${d.getFullYear()}`;

const lastFridayOfMonth = (year, month) => {
  const last = new Date(year, month + 1, 0);
  last.setDate(last.getDate() - ((last.getDay() - 5 + 7) % 7)); // 5 = Friday
  return last;
};

/** Next Night of Encounter (last Friday of the current month) */
const nextNightOfEncounter = (() => {
  const now = new Date();
  let target = lastFridayOfMonth(now.getFullYear(), now.getMonth());
  if (target.getTime() < now.getTime()) target = lastFridayOfMonth(now.getFullYear(), now.getMonth() + 1);
  return target;
})();

/** Next Covenant Day of Exemption (first Sunday of the month) */
const nextCovenantDay = (() => {
  const now = new Date();
  let target = new Date(now.getFullYear(), now.getMonth(), 1);
  target.setDate(target.getDate() + ((7 - target.getDay()) % 7));
  if (target.getTime() <= now.getTime()) {
    target = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    target.setDate(target.getDate() + ((7 - target.getDay()) % 7));
  }
  return target;
})();

/** Next annual Shiloh convention (December) */
const nextShiloh = (() => {
  const now = new Date();
  const thisYear = new Date(now.getFullYear(), 11, 1);
  return thisYear.getTime() > now.getTime() ? thisYear.getFullYear() : now.getFullYear() + 1;
})();

/** Next annual Youth Alive Congress (New Year, January) */
const nextYouthCongress = (() => {
  const now = new Date();
  const thisJan = new Date(now.getFullYear(), 0, 1);
  return thisJan.getTime() > now.getTime() ? thisJan.getFullYear() : now.getFullYear() + 1;
})();

export const events = [
  {
    slug: `shiloh-${nextShiloh}`,
    title: `Shiloh ${nextShiloh}`,
    subtitle: "Annual International Convention",
    date: `December ${nextShiloh}`,
    time: "Official dates announced annually",
    location: "Canaanland, Ota & All Branches",
    featured: true,
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1400&q=85",
    text: "The largest gathering of faith — the annual convocation of Winners Chapel worldwide, held each December at the international headquarters. A time of prophetic declarations, supernatural encounters, and divine turnaround.",
  },
  {
    slug: "night-of-encounter",
    title: "Night of Encounter",
    subtitle: "Monthly Power Night · Last Friday",
    date: fmtDate(nextNightOfEncounter),
    time: "10:00 PM",
    location: "Iworoko",
    image: eventEncounter,
    text: "A night of deep worship, intense prayer, and prophetic ministration for breakthrough. Holds every last Friday of the month.",
  },
  {
    slug: "covenant-day-of-exemption",
    title: "Covenant Day of Exemption",
    subtitle: "Special Sunday Service",
    date: fmtDate(nextCovenantDay),
    time: "7:30 AM & 9:30 AM",
    location: "Iworoko",
    image: eventExemption,
    text: "A day of divine exemption from every evil agenda. Come expecting your miracle!",
  },
  {
    slug: `youth-alive-congress-${nextYouthCongress}`,
    title: `Youth Alive Congress ${nextYouthCongress}`,
    subtitle: "Youth Ministry Congress",
    date: `January ${nextYouthCongress}`,
    time: "As announced",
    location: "Iworoko",
    image: eventYouthAlive,
    text: "Empowering young people to take charge and dominate in every sphere of life. The annual congress gathers the youth of Winners Chapel together in a fresh wave of kingdom impact.",
  },
];

export const testimonies = [
  { name: "Sister Grace", role: "Miracle Baby", text: "God did it for me! After 7 years of waiting, I received my miracle baby. The covenant of fruitfulness is real!" },
  { name: "Brother Emmanuel", role: "Divine Healing", text: "I was diagnosed with a terminal illness, but through the prophetic word, I received total healing. My doctors were amazed!" },
  { name: "Sister Faith", role: "Financial Breakthrough", text: "From owing millions in debt to financial freedom in just 3 months. The covenant of prosperity works!" },
  { name: "Brother Daniel", role: "Career Breakthrough", text: "I got my dream job after 2 years of unemployment. The seed I sowed at Shiloh broke the barrier!" },
  { name: "Sister Blessing", role: "Restoration", text: "My marriage was restored miraculously. What God has joined, no man can put asunder!" },
];

export const giving = {
  verse: "\u201CGive, and it shall be given unto you; good measure, pressed down, and shaken together\u201D — Luke 6:38",
  options: [
    { title: "Tithes", icon: "gem", text: "Honour the Lord with your substance and the first fruits of all your increase." },
    { title: "Offerings", icon: "sprout", text: "Sow generously and reap bountifully. Your seed is your future harvest." },
    { title: "Special Seed", icon: "flame", text: "Targeted giving for specific breakthroughs and covenant blessings." },
  ],
  bank: [
    { label: "Bank", value: "Zenith Bank" },
    { label: "Account Name", value: "Living Faith Church Iworoko" },
    { label: "Account Number", value: "1014880673" },
  ],
};

export const imNewSteps = [
  { title: "Welcome Home", icon: "home", text: "We're thrilled you're considering visiting us! At Winners Chapel Iworoko, you'll find a warm, loving community eager to welcome you." },
  { title: "What to Expect", icon: "sparkles", text: "A church where you never fail in anything you do — powerful praise, life-changing sermons rooted in God's word, and an atmosphere of faith that ignites your spirit." },
  { title: "Service Times", icon: "clock", text: "Sunday Worship — 1st Service: 7:30 AM, 2nd Service: 9:30 AM. Covenant Hour of Prayer — Mondays to Fridays: 5:30 – 6:30 AM. Midweek Service — Wednesdays: 5:30 – 7:00 PM." },
  { title: "Get Connected", icon: "users", text: "Join a department, attend our Bible study groups, connect with a cell fellowship, and become part of the Winners family." },
  { title: "Grow With Us", icon: "sprout", text: "We believe in your destiny! From Foundation School to leadership training, we'll walk with you every step of the way." },
];

export const alumni = {
  intro:
    "As a church in a school area, Living Faith serves many students and graduates. We welcome alumni who want to keep investing in the next generation, receive encouragement after college, and stay part of our shared spiritual family.",
  highlights: [
    { title: "Graduate Fellowship", text: "A space for students who have graduated to stay connected with friends, mentors, and weekly prayer support." },
    { title: "Campus Mentor Teams", text: "Alumni return to help student leaders, small groups, and campus ministries grow stronger every semester." },
    { title: "Life After School", text: "Practical teachings, career encouragement, and faith support for graduates stepping into new jobs and communities." },
  ],
  invite:
    "If you graduated from school nearby or recently left campus life, we invite you to keep connecting here. Your experience makes this church stronger, and there are always students who need your encouragement.",
};

export const galleryImages = Array.from({ length: 20 }, (_, i) => ({
  src: `/images/gallery/gallery-${i + 1}.png`,
  alt: `Church moment ${i + 1} — Living Faith Church Iworoko`,
}));

export const liveStream = {
  youtubeHref: "https://youtu.be/02BpQ-bB30s",
  embedId: "02BpQ-bB30s",
  cover: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1600&q=85",
};

export const stats = [
  { value: "1981", label: "Founded" },
  { value: "Global", label: "Reach" },
  { value: "40+", label: "Years of Faith" },
];