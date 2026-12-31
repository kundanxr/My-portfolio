export type Project = {
  slug: string;
  name: string;
  art: "pace" | "ridge" | "forma";
  image: string;
  alt: string;
  industry: string;
  role: string;
  type: string;
  year: string;
  skills: string[];
  summary: string;
  brief: string;
  challenge: string;
  constraint: string;
  question: string;
  researchPlan: string;
  priority: string;
  flow: string[];
  initial: string;
  revised: string;
  palette: string[];
  visual: string;
  prototypeTask: string;
  measure: string;
  reflection: string;
};

// Self-initiated design prompts. All amounts, trails and product dimensions are sample data.
export const projects: Project[] = [
  {
    slug: "pace",
    name: "Pace",
    art: "pace",
    image: "/images/pace.webp",
    alt: "Two Pace mobile screens showing a spending estimate and a weekly activity chart.",
    industry: "Fintech",
    role: "Product designer",
    type: "Mobile app",
    year: "2026",
    skills: ["Product strategy", "Interaction design", "Prototyping"],
    summary: "A clearer picture of what’s left to spend before payday.",
    brief: "A budgeting app that separates the money in an account from the money already spoken for.",
    challenge: "A balance isn’t a budget.",
    constraint:
      "Imagine checking your account before buying a train ticket. Rent is due tomorrow. A subscription renews on Friday. The number on the screen is accurate, but it doesn’t answer your question. The challenge is to offer a useful estimate without making a promise the bank can’t keep.",
    question: "Would you trust a number you couldn’t explain?",
    researchPlan:
      "I’d ask people with different pay schedules to talk through a recent spending decision, using fictional statements rather than sharing private data. I’d listen for what they subtract, what they forget and where they leave a buffer.",
    priority:
      "My working assumption is that trust matters more than a quick answer. Before adding categories or forecasts, I’d make every deduction inspectable and let someone try a different buffer.",
    flow: ["Check estimate", "Inspect deductions", "Adjust buffer"],
    initial:
      "The balance leads. To work out what’s left, you have to find each upcoming bill and do the subtraction yourself.",
    revised:
      "Lead with the estimate and its end date. Keep the account balance one step away, along with the exact deductions behind the estimate.",
    palette: ["#181622", "#7762D9", "#EAE5FF", "#D4F36B"],
    visual:
      "Large tabular figures hold their position as the estimate changes. Lavender groups related amounts, while a minus sign and a label distinguish each deduction without relying on color. The calculation stays available beside the total.",
    prototypeTask: "Check the estimate, open the calculation and change the amount set aside.",
    measure:
      "Compare both versions on a fictional payday task. I’d measure how often someone identifies the correct amount, then ask them to explain it. A fast but unexplained answer is a warning, not a win.",
    reflection:
      "The word “safe” is a stronger claim than an estimate can support. I’d test the label “Left after bills” and cover the harder cases next: late deposits, irregular income and a bill larger than the balance.",
  },
  {
    slug: "ridge",
    name: "Ridge",
    art: "ridge",
    image: "/images/trail.webp",
    alt: "The Ridge trail-planning identity over a winding mountain path in the Dolomites.",
    industry: "Travel & outdoors",
    role: "UX/UI designer",
    type: "Mobile app",
    year: "2026",
    skills: ["User flows", "Information architecture", "Visual design"],
    summary: "A trail finder that starts with the time you have.",
    brief: "A route-planning concept for the space between a free afternoon and a big day outdoors.",
    challenge: "A beautiful trail can still be the wrong trail.",
    constraint:
      "Two walks can cover the same distance and take very different amounts of time. A photo gallery is a lovely way to get inspired, but a poor way to decide whether you’ll be back for the last bus. I wanted to make that constraint visible before someone falls in love with a view.",
    question: "What makes a route feel achievable?",
    researchPlan:
      "I’d invite occasional walkers and experienced hikers to plan an outing with a fixed return time. I’d ask them to compare trail descriptions and mark every detail they’d need to confirm elsewhere. A desk exercise can’t tell us how well a route works on the mountain.",
    priority:
      "Start with the available time. Show estimated duration and ascent together, and keep difficulty in words. Leave social recommendations until the basic comparison is easy to make.",
    flow: ["Choose time", "Compare trails", "Save a route"],
    initial:
      "A single scenic photo and a distance give each route equal weight. There’s no way to tell which one fits before opening the details.",
    revised:
      "A time filter narrows the list first. Each route puts duration, climb and difficulty in the same order so it’s easier to compare.",
    palette: ["#142E25", "#406354", "#EAF2E8", "#E3FC79"],
    visual:
      "Photos are for recognition, not for reading directions. Route information sits on a solid surface, with short labels and a repeatable order. A text confirmation accompanies the bookmark so its meaning doesn’t depend on an icon.",
    prototypeTask: "Set a time limit, inspect a route and save it to the shortlist.",
    measure:
      "I’d track the proportion of chosen walks that meet the time and ascent constraints, plus how often someone needs to backtrack. Then I’d repeat the task in outdoor light with a slower connection.",
    reflection:
      "The time filter simplifies a decision but can imply false precision. A next version would show a range, disclose the assumed walking pace and distinguish a saved route from a map that works offline.",
  },
  {
    slug: "forma",
    name: "Forma",
    art: "forma",
    image: "/images/chair.webp",
    alt: "Forma product page with a sculptural ash wood lounge chair in rust upholstery.",
    industry: "Furniture & retail",
    role: "Product designer",
    type: "Responsive web",
    year: "2026",
    skills: ["Wireframing", "Design systems", "Accessibility"],
    summary: "A furniture shop that puts scale beside style.",
    brief: "An editorial storefront that helps someone check a chair against the space they actually have.",
    challenge: "An empty studio has no sense of scale.",
    constraint:
      "The hero photograph needs to sell the shape and texture of the chair. It can’t tell you whether the arms fit between a window and a bookshelf. That second question shouldn’t require a trip to a specifications tab or a separate measuring app.",
    question: "When does a measurement become useful?",
    researchPlan:
      "I’d ask people shopping for a small space to sketch where a chair might go, then look for the dimensions they need on a sample page. I’d include shoppers who use screen readers and people who work in different units.",
    priority:
      "I chose a width comparison over an augmented-reality preview. It needs just one measurement, works without camera permission and exposes the calculation. The trade-off: width alone can’t guarantee a fit.",
    flow: ["View chair", "Enter space width", "Compare widths"],
    initial:
      "Width is buried among the material and care notes. Checking the chair means remembering the number, leaving the image and calculating the difference.",
    revised:
      "The width sits beside the product name. A single inline check reports the remaining space or shortfall and keeps the units visible.",
    palette: ["#291E19", "#AB3818", "#F2DBC2", "#FFFAF1"],
    visual:
      "An editorial serif carries the product name. Plain sans-serif labels and a persistent unit keep the measurements legible. The same labeled input and text result can be reused for other items, including when a value is missing or invalid.",
    prototypeTask: "Try a space narrower than the chair, then change the width and check again.",
    measure:
      "Ask shoppers to assess two spaces, one just wide enough and one too narrow. I’d look at correct decisions, unit errors and whether anyone mistakes a width check for a delivery guarantee.",
    reflection:
      "It’s tempting to put a green check beside the chair. A precise answer is more useful: how many centimeters are left? Depth, room to move around the chair and the delivery path still need their own checks.",
  },
];

export function projectUrl(project: Project) {
  return `/work/${project.slug}/`;
}
