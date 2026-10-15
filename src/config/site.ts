// ============================================================
// CENTRAL CONFIGURATION: most edits happen in this one file.
// Colours are in src/app/globals.css (see the @theme block).
// ============================================================

export type Partner = {
  name: string;
  logo: string; // e.g. "/partners/acme.png" (file placed in public/partners/)
  description?: string;
  url?: string; // official website
};

export const site = {
  name: "HackathonGirls",
  // Put your logo file in /public and set e.g. "/logo.png". Leave "" to use the text logo.
  logoSrc: "logo.png",

  event: {
    presenter: "HackathonGirls presents",
    title: "AI for Web Development Workshop",
    headline: "Build for the Web, with AI.",
    dates: "27–28 November 2026",
    datesNote: "proposed dates",
    venue: "The Gambia",
    venueNote: "venue to be announced",
    cost: "Free participation",
    audience: "For girls and women",
    level: "Beginner-friendly",
    levelNote: "subject to final confirmation",
  },

  links: {
    // >>> PASTE YOUR GOOGLE FORM LINKS HERE (must start with https://) <<<
    participantRegistrationUrl: "PASTE_PARTICIPANT_FORM_URL_HERE",
    coachApplicationUrl: "PASTE_COACH_FORM_URL_HERE",
  },

  contact: { email: "hackathongirls@gmail.com" },

  // Leave url as "" to hide a link. Instagram is empty because the link supplied was the Facebook one.
  socials: [
    { label: "Facebook", url: "https://www.facebook.com/profile.php?id=100069356973684" },
    { label: "Instagram", url: "https://www.instagram.com/hackathon_girls/" },
    { label: "TikTok", url: "https://www.tiktok.com/@hackathongirls" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/hackathongirls-gambia-2448293ba" },
  ],

  // Add partners here when confirmed. While empty, the logo grid is hidden.
  partners: [] as Partner[],
  // Example:
  // { name: "Example Org", logo: "/partners/example.png", description: "Short line.", url: "https://example.org" },

  // PROVISIONAL wording, replace with the official text when available.
  aboutOrg:
    "HackathonGirls is a community in The Gambia that encourages girls and women to take part in technology. Its work focuses on practical learning, building confidence, and bringing people together to learn and create.",

  faq: [
    { q: "What is AI for Web Development?", a: "It means using AI tools to help plan, design and write the pages of a website. In this workshop you will try it hands-on and learn to check what the AI produces." },
    { q: "Who can apply?", a: "The workshop is for girls and women. Age eligibility and any other requirements will be announced once the organisers have confirmed them." },
    { q: "Is the workshop free?", a: "Yes, participation is free." },
    { q: "Do I need previous coding experience?", a: "The workshop is planned to be beginner-friendly. This is subject to final confirmation, and any requirements will be announced." },
    { q: "When will the workshop take place?", a: "The proposed dates are Friday 27 and Saturday 28 November 2026. These are not yet fully confirmed." },
    { q: "Where will the workshop be held?", a: "In The Gambia. The exact venue is to be announced." },
    { q: "Will I need a laptop?", a: "This is still to be confirmed. We will share equipment details once they are decided." },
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
