// Everything a non-developer might want to change lives in this one file.

export const site = {
  name: "Steel City Retaining Walls",
  legalName: "Steel City Retaining Walls LLC",
  url: "https://steelcitywalls.com",
  phone: "(412) 414-6323",
  phoneHref: "tel:+14124146323",
  email: "info@steelcitywalls.com",
  hic: "PA227726",
  insurance: "$1M liability insured",
  region: "Greater Pittsburgh",
  // Big photo at the top of the homepage and town pages.
  heroImage: "/projects/driveway-walls-block-steps/01-finished.jpg",
  heroAlt: "Block retaining walls and built-in block steps along a new driveway",
  city: "Pittsburgh",
  state: "PA",
};

export const services = [
  {
    slug: "retaining-walls",
    title: "Retaining Walls",
    blurb:
      "New walls and full replacements, from a 2 ft garden wall to engineered walls over 4 ft. We handle the engineer, survey and borough permits when your wall needs them.",
    featured: true,
  },
  {
    slug: "patios",
    title: "Patios",
    blurb: "Paver patios built on a properly compacted base so they stay flat and drain the way they should.",
  },
  {
    slug: "walkways",
    title: "Walkways & Steps",
    blurb: "Paver walkways and block steps that tie your driveway, patio and front door together.",
  },
  {
    slug: "outdoor-fireplaces",
    title: "Outdoor Fireplaces",
    blurb: "Block fireplaces and fire features that turn a patio into the place everyone ends up.",
  },
] as const;

export const projectTypes = [
  "New retaining wall",
  "Replace a failing wall",
  "Patio",
  "Walkway or steps",
  "Outdoor fireplace",
  "Something else",
];

export const warningSigns = [
  { title: "Leaning or tilting", text: "The top of the wall is moving away from the hill behind it." },
  { title: "Bulging in the middle", text: "The face pushes out while the ends stay put — the soil is winning." },
  { title: "Cracks and loose block", text: "Stair-step cracks, shifted caps or block that has popped out." },
  { title: "Water and soil washing out", text: "Wet spots, mud at the base or soil leaking through the joints." },
];

export const steps = [
  { title: "Free on-site estimate", text: "We walk the site with you, measure, and talk through options. You get a clear written quote." },
  { title: "Design & permits", text: "For walls over 4 ft we bring in the engineer and surveyor and pull the borough permits." },
  { title: "Build", text: "Excavation, compacted base, drainage, block and backfill — built to the plan, not eyeballed." },
  { title: "Clean finish", text: "We grade, clean up and walk the finished job with you before we call it done." },
];

// Each town gets its own page at /retaining-walls/<slug>. Dropping a town?
// Add its slug to the redirects in next.config.ts so old links still land.
const areas = {
  South: ["Mt. Lebanon", "Upper St. Clair", "Peters Township", "Bethel Park", "South Fayette", "Jefferson Hills"],
  North: ["Sewickley", "Sewickley Heights", "Wexford", "Franklin Park", "Cranberry Township", "Hampton Township"],
  East: ["Fox Chapel", "O'Hara Township", "Oakmont", "Murrysville"],
  City: ["Shadyside", "Squirrel Hill", "Point Breeze"],
} as const;

export type Area = keyof typeof areas;

export const towns = (Object.entries(areas) as [Area, readonly string[]][]).flatMap(([area, names]) =>
  names.map((name) => ({
    name,
    area,
    slug: name.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-"),
  })),
);

export const faqs = [
  {
    q: "How much does a retaining wall cost?",
    a: "It depends on the height, length, access to the site, drainage and the block you choose, so we don't quote off a phone call. The estimate is free and you get a written price before any work starts.",
  },
  {
    q: "Does my wall need a permit or an engineer?",
    a: "Many Pittsburgh-area municipalities require engineering and a permit for walls over 4 ft. If yours does, we coordinate the engineer, surveyor and permit for you.",
  },
  {
    q: "Can you fix my wall instead of replacing it?",
    a: "Sometimes. A section that has shifted can often be rebuilt. A wall that is leaning or bulging along its length usually needs to be replaced. We'll tell you straight which one you're dealing with.",
  },
  {
    q: "Are you licensed and insured?",
    a: `Yes. We're a registered Pennsylvania home improvement contractor (PA HIC #${site.hic}) and carry $1M in general liability insurance.`,
  },
  {
    q: "What block do you use?",
    a: "Mostly Versa-Lok segmental retaining wall block, which is built for structural walls. We'll show you colors and finishes at the estimate.",
  },
  {
    q: "Do you take small jobs?",
    a: "Yes. We build everything from small garden walls and steps to large engineered walls and full backyard hardscapes.",
  },
];
