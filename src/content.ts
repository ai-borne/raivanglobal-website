import film from "../assets/film/hero-film.mp4";
import filmSmall from "../assets/film/hero-film-720.mp4";
import filmWebm from "../assets/film/hero-film.webm";
import filmSmallWebm from "../assets/film/hero-film-720.webm";
import filmPoster from "../assets/film/hero-poster.jpg";
import shoulder from "../assets/firm-shoulder.jpg";
import shoulderSmall from "../assets/firm-shoulder-small.jpg";
import planning from "../assets/raivan-planning-v5.jpg";
import planningSmall from "../assets/raivan-planning-v5-small.jpg";
import site from "../assets/planning-light.jpg";
import siteSmall from "../assets/planning-light-small.jpg";
import nightDark from "../assets/night-dark.webp";
import nightDarkSmall from "../assets/night-dark-small.webp";
import nightLit from "../assets/night-lit.webp";
import nightLitSmall from "../assets/night-lit-small.webp";
import nightReady from "../assets/night-ready.webp";
import nightReadySmall from "../assets/night-ready-small.webp";
import privateImage from "../assets/private.webp";
import enterpriseImage from "../assets/enterprise.webp";

// Working approved copy from BRIEF.md. Keep wording and punctuation verbatim.
export const copy = {
  hero: {
    title: "Your independent security advisers.",
    body: "We advise individuals, families and enterprises on security strategy, oversee their existing arrangements and independently verify their effectiveness.",
    action: "Discover our approach",
  },
  approach: {
    title: "Having security and knowing it works are two different things.",
    body: "Your security may involve many people, systems and providers. RAIVAN brings the independent expertise to assess how effectively they work together, identify what may be overlooked and guide what needs to change.",
  },
  methodology: {
    number: "4,181",
    caption: "Audit checks across six stages of security assurance.",
    body: "A structured framework for identifying risks, evaluating security effectiveness and assessing operational readiness.",
    action: "Explore our methodology",
    note: "Applicable assessments are selected for each engagement. The framework includes cross-filed checks.",
  },
  clients: {
    title:
      "For those who have too much at stake to leave their security unverified.",
    private: {
      title: "Private clients.",
      body: "Routine performance is not the same as crisis readiness. We independently assess your personal, family and estate security and, through controlled exercises, evaluate how effectively your existing security teams and systems respond under pressure.",
      action: "Private advisory",
    },
    enterprise: {
      title: "Enterprise clients.",
      body: "When security affects profitability, asset integrity and operational continuity, its effectiveness becomes a leadership responsibility. We independently evaluate existing controls, identify overlooked exposures and assess preparedness for events that could disrupt business operations.",
      action: "Enterprise advisory",
    },
  },
  firm: {
    title: "Special Forces experience. A culture of discretion.",
    paragraphs: [
      "Led by Special Forces officers, RAIVAN brings a discipline of anticipating risk, meticulous planning and sound judgement under pressure to the security decisions our clients face.",
      "This experience informs a structured methodology for assessing risk, evaluating preparedness and independently verifying security effectiveness.",
    ],
    confidentiality: "Confidentiality is fundamental to our work.",
    note: "We do not publish the identities of our clients or details of their security arrangements. Discretion is integral to every relationship we undertake.",
  },
  contact: {
    title: "It begins with a conversation.",
    body: "Every security environment is different. We begin by understanding yours.",
    action: "Request a private consultation",
  },
  footer: "RAIVAN GLOBAL — Independent Security Advisory & Assurance",
} as const;

export const images = {
  private: privateImage,
  enterprise: enterpriseImage,
  site: { src: site, small: siteSmall },
  planning: { src: planning, small: planningSmall },
  // One house at night, dark, with one light on, and with the grounds lit (graded from raivan-architecture-v5).
  nightDark: { src: nightDark, small: nightDarkSmall },
  nightLit: { src: nightLit, small: nightLitSmall },
  nightReady: { src: nightReady, small: nightReadySmall },
  shoulder: { src: shoulder, small: shoulderSmall, width: 1122, height: 1402 },
} as const;

// Hero film: the estate from above, then its drawn analysis (scripts/build-hero-film.sh).
export const heroFilm = {
  src: film,
  small: filmSmall,
  webm: filmWebm,
  smallWebm: filmSmallWebm,
  poster: filmPoster,
} as const;

// Methodology and advisory details retained from the supplied HTML prototype.
export const stages = [
  {
    name: "Assess",
    description: "Understand risks and existing arrangements.",
  },
  { name: "Anticipate", description: "Consider evolving exposure." },
  { name: "Plan", description: "Guide appropriate security measures." },
  { name: "Prepare", description: "Evaluate crisis preparedness." },
  { name: "Train", description: "Develop relevant readiness and competence." },
  {
    name: "Assure",
    description: "Verify effectiveness and review improvements.",
  },
] as const;
export type DialogKind = "methodology" | "privacy";
export type OpenDialog = (kind: DialogKind) => void;
