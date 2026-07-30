// -----------------------------------------------------------------------------
// Site content
// -----------------------------------------------------------------------------
// Everything the brochure displays lives here so a new site can be created by
// editing this one file (plus swapping the images in `public/images/` and the
// env vars in `.env`). Nothing else should need to change per-project.
// -----------------------------------------------------------------------------

export const site = {
  name: "Acme Co.",
  tagline: "A short, punchy line about what you do and for whom.",

  // Shown as a small badge above the hero heading.
  heroBadge: "Your city or category here",

  // Images live in public/images/ — replace with your own (any format works,
  // these are placeholder SVGs so the template runs out of the box).
  heroImage: "/images/hero.svg",

  nav: [
    { label: "About", href: "#about" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],

  // Feature strip shown just below the hero.
  facts: [
    { icon: "check", label: "Feature one", detail: "Short supporting detail" },
    { icon: "shield", label: "Feature two", detail: "Short supporting detail" },
    { icon: "clock", label: "Feature three", detail: "Short supporting detail" },
    { icon: "users", label: "Feature four", detail: "Short supporting detail" },
  ],

  about: {
    eyebrow: "Why choose us",
    heading: "A heading that sells the benefit",
    intro:
      "One or two sentences that expand on your tagline — what you do, who " +
      "it's for, and why it matters. Replace this with real copy about your " +
      "business.",
    // Second image next to the About copy.
    image: "/images/about.svg",
    imageCaption: "A short caption for the second image.",
    features: [
      "A specific feature or benefit",
      "Another feature or benefit",
      "Keep these short and concrete",
      "Aim for four to eight bullet points",
      "Each one should be scannable",
      "Avoid vague marketing language",
    ],
  },

  location: {
    heading: "Find us",
    body:
      "Directions or context for how to reach you — replace with your own " +
      "copy, or repurpose this section as a service-area description if you " +
      "don't have a physical location.",
    address: "123 Example Street, Some City, Country",
    // Query used for the live, key-free Google Maps embed (no API key needed).
    mapQuery: "London, UK",
    // Optional link to an exact Google Maps pin, if you have one.
    pinUrl: "https://maps.google.com",
  },

  contact: {
    email: "hello@yourdomain.com",
    phone: "+1 555 000 0000",
  },

  footer: {
    tagline: "Replace with a one-line description of your business.",
  },
};

// -----------------------------------------------------------------------------
// Pricing
// -----------------------------------------------------------------------------
// A generic tiered pricing table. Add, remove, or edit tiers as needed —
// the section renders however many entries are in `tiers`.
export const pricing = {
  eyebrow: "Pricing",
  heading: "Simple, transparent pricing",
  subheading: "Pick the plan that fits — replace with your own pricing model.",
  tiers: [
    {
      name: "Starter",
      price: "99",
      period: "/ month",
      description: "For small projects just getting started.",
      features: ["Feature one", "Feature two", "Feature three"],
      cta: "Get started",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "249",
      period: "/ month",
      description: "For growing teams that need more.",
      features: ["Everything in Starter", "Feature four", "Feature five"],
      cta: "Get started",
      highlighted: true,
    },
  ],
};
