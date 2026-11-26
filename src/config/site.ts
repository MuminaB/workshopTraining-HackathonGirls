// ============================================================
// CENTRAL CONFIGURATION: most edits happen in this one file.
// Colours are in src/app/globals.css (see the @theme block).
// ============================================================

export type GalleryImage = {
  src: string; // e.g. "/gallery/workshop-1.jpg"
  alt: string; // describe what is in the photo
  caption?: string; // optional short line under the photo
};

export type Partner = {
  name: string;
  logo: string; // e.g. "/partners/acme.png" (file placed in public/partners/)
  description?: string;
  url?: string; // official website
};

export type Organiser = {
  name: string;
  role?: string; // optional, e.g. a title you've confirmed with them
  photo?: string; // e.g. "/organisers/amie-jallow.jpg"; leave out to show initials
  link?: string; // full profile URL starting with https://
};
export type Coach = Organiser; // same fields: name, role, photo, link

export const site = {
  name: "HackathonGirls",
  // Put your logo file in /public and set e.g. "/logo.png".  
  logoSrc: "/logo.png",

    // Optional photo behind the top section. Put the file in /public. Leave "" for a plain navy background.
  heroImage: "/hero.jpg",

  event: {
    presenter: "HackathonGirls presents",
    title: "AI for Web Development Workshop",
    headline: "Build for the Web, with AI.",
    dates: "28 November 2026",
    datesNote: "",
    venue: "The Gambia",
    venueNote: "",
    cost: "Free participation",
    audience: "For girls and women",
    level: "Beginner-friendly",
    levelNote: "",
  },

  links: {
    participantRegistrationUrl: "https://forms.gle/7Hc5FaFj9yzEaVe76",
    coachApplicationUrl: "https://forms.gle/qL6G9zJBut7aoPzM8",
  },

  contact: { email: "hackathongirls@gmail.com" },
  
  socials: [
    { label: "Facebook", url: "https://www.facebook.com/hackathonGirlsBanjul" },
    { label: "Instagram", url: "https://www.instagram.com/hackathon_girls/" },
    { label: "TikTok", url: "https://www.tiktok.com/@hackathongirls" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/hackathongirls-gambia-2448293ba" },
  ],

  gallery: [
    { src: "/gallery/image1.jpg", alt: "", caption: "" },
    { src: "/gallery/image2.jpg", alt: "", caption: "" },
    { src: "/gallery/image3.jpg", alt: "", caption: "" },
    { src: "/gallery/image4.jpg", alt: "", caption: "" },
    { src: "/gallery/image5.jpg", alt: "", caption: "" },
    { src: "/gallery/image6.jpg", alt: "", caption: "" },
  ] as GalleryImage[],

  // Add partners here when confirmed. While empty, the logo grid is hidden.
  partners: [
    { name: "Africell Impact Foundation", logo: "/partners/ImpactFoundation.png"},
    { name: "Forté Innovations Ltd.", logo: "/partners/forte.png", url: "https://forte-innovations.com/"},
    { name: "UTG ITCA", logo: "/partners/ITCA.jpeg"},
  ] as Partner[],
  // Example:
  // { name: "Example Org", logo: "/partners/example.png", description: "Short line.", url: "https://example.org" },
    

  organisers: [
      { name: "Juma Baldeh", role: "Founder", photo: "/organisers/Juma.jpeg", link: "https://angeljum.github.io/juma/"},
      { name: "Nyimansata Fofana", role: "President", photo: "/organisers/Nyima.jpeg", link: "https://www.linkedin.com/in/nyima459/"},
      { name: "Muminatou Barrow", role: "Strategy & Innovation Lead", photo: "/organisers/Mumi.png", link: "https://www.linkedin.com/in/muminatoubarrow1/"},
      { name: "Hawa Cham", role: "Technical Lead", photo: "/organisers/HawaCham.jpeg", link: "https://www.linkedin.com/in/hawa-cham-a53419265/"},
      { name: "Isatou Diop", role: "IPRO", photo: "/organisers/IsatouDiop.jpg", link: ""},
      { name: "Sarah Murewa", role: "Assistant IPRO", photo: "/organisers/Sarah.jpeg", link: ""},
    // { name: "Full Name", role: "Optional role", photo: "/organisers/full-name.jpg", linkedin: "https://www.linkedin.com/in/their-profile" },
  ] as Organiser[],

    coaches: [
    // { name: "Full Name", photo: "/coaches/full-name.jpg", link: "https://www.linkedin.com/in/their-profile" },
      { name: "Hawa Cham", photo: "/coaches/HawaCham.jpeg", link: "https://www.linkedin.com/in/hawa-cham-a53419265/" },
      { name: "Muminatou Barrow", photo: "/coaches/Mumi.png", link: "https://www.linkedin.com/in/muminatoubarrow1/" },
      { name: "Ass Gaye", photo: "/coaches/AssGaye.jpg", link: "https://my-porfolio-01-three.vercel.app/" },
      { name: "Alassan Saine", photo: "/coaches/AlassanSaine.jpg", link: "" },
      { name: "Fatou Samba", photo: "/coaches/FatouSamba.jpeg", link: "" },
      { name: "Algasim Jallow", photo: "/coaches/AlgasimJallow.png", link: "" },
      { name: "Oumie Bojang", photo: "/coaches/OumieBojang.jpeg", link: "https://github.com/Bojangwo/FarmConnect-Frontend" },
      { name: "Mamadou Bah", photo: "/coaches/MamadouBah.png", link: "" },
      { name: "Amie Sohna", photo: "/coaches/AmieSohna.jpeg", link: "http://github.com/sohnaamie" },
      { name: "Sulayman Colley", photo: "/coaches/SulaymanColley.png", link: "https://www.linkedin.com/in/sulayman-colley-88a6b4350?utm_source=share_via&utm_content=profile&utm_medium=member_ios" },
      { name: "Kumba Khan", photo: "/coaches/KumbaKhan.jpeg", link: "" },
  ] as Coach[],

  // PROVISIONAL wording, replace with the official text when available.
  aboutOrg:
    "HackathonGirls is a community in The Gambia that encourages girls and women to take part in technology. Its work focuses on practical learning, building confidence, and bringing people together to learn and create.",

  faq: [
    { q: "What is AI for Web Development?", a: "It means using AI tools to help plan, design and write the pages of a website. In this workshop you will try it hands-on and learn to check what the AI produces." },
    { q: "Who can apply?", a: "The workshop is for girls and women 18 and above. It is beginner friendly." },
    { q: "Is the workshop free?", a: "Yes, participation is free." },
    { q:"Will there be food?", a: "Yes, food and water will be provided"},
    { q: "Do I need previous coding experience?", a: "The workshop will be beginner-friendly. You do not need heavy coding experience to attend." },
    { q: "When will the workshop take place?", a: "The proposed date is Saturday 28 November 2026." },
    { q: "Where will the workshop be held?", a: "The workshop will be held at the Africell Impact Foundation, Fajara." },
    { q: "Will I need a laptop?", a: "Yes, it is mandatory for all participants to bring along a laptop." },
    { q: "How do I apply to be a coach?", a: "Use the Apply to Be a Coach button on this page to open the coach application form." },
  ],

  nav: [
    { label: "About the Workshop", href: "#about" },
    { label: "What You'll Learn", href: "#learn" },
    { label: "Coaches", href: "#coaches" },
    { label: "Partners", href: "#partners" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
};

export const isLive = (url: string) => /^https:\/\//.test(url.trim());
