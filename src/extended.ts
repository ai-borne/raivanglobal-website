// Extended homepage copy, drawn from the Private Client Introduction (V0.6) and
// the Strategic Briefing (V2), rewritten as one story: a night that goes wrong,
// who answers for the whole, the questions to ask, how RAIVAN tests, what the
// client receives. DRAFT: pending partner approval. Once approved, add these
// passages to BRIEF.md so `npm run check:copy` protects them too.

// Each moment has its event, then the reason it went wrong: a small gap that was
// there long before the night. `after` is the same part once it has been tested.
export const night = {
  title: "2 a.m. Everything you installed is working.",
  steps: [
    { time: "02:14", event: "The camera records a man at the garden wall.", why: "No one watches the screens after midnight.", part: "Screens", gap: "Unwatched", after: "Watched live" },
    { time: "02:16", event: "The alarm sounds. The guard switches it off.", why: "It has rung falsely for months. He has stopped believing it.", part: "Alarm", gap: "Ignored", after: "Trusted" },
    { time: "02:19", event: "He sees the man and calls his supervisor. No response.", why: "His orders end with that call. No one ever told him what to do next.", part: "Guard", gap: "On his own", after: "Ready to act" },
    { time: "02:24", event: "Your family is awake. They do not know where to go.", why: "There is a safe room. No one has ever practised reaching it.", part: "Family", gap: "Unprepared", after: "Rehearsed" },
  ],
  end: "The equipment worked. The security did not.",
  endNote: "Four small gaps. Every one was there the day before, and no one had checked.",
  turn: "RAIVAN runs this night before it happens.",
  turnNote: "In a controlled exercise, with your own people and systems. We find each gap, see that it is fixed, then run the night again.",
} as const;

export const independence = {
  providers: [
    { name: "Your security agency", role: "answers for its guards." },
    { name: "Your technology provider", role: "answers for its systems." },
    { name: "Your estate team", role: "answers for the property." },
  ],
  title: "Who looks after the complete picture?",
  body: "Each may be excellent at what they do. But each reports on its own part, and no one can independently check their own work. That is the part RAIVAN takes on.",
  commitments: ["No equipment sales.", "No guard force.", "No vendor commissions."],
  close: "Your security interests come first.",
  note: "If someone already verifies your security as a whole, you may not need us.",
} as const;

export const questions = {
  private: [
    "If a business dispute became a threat to your family, how quickly could your protection change?",
    "Has each member of your family been considered on their own, or only the house?",
    "Who checks the people you trust?",
    "Would your staff recognise a convincing impersonator?",
    "Have your guards, staff and family ever rehearsed an emergency together?",
  ],
  enterprise: [
    "Has anyone independent checked that the stock matches the records?",
    "When a shipment arrives short, can you establish where the loss happened?",
    "Are you receiving the protection you pay for?",
    "Would your security hold if a disruption halted operations?",
    "When a fix is reported complete, does anyone retest it?",
  ],
  close: "If any answer is “I’m not sure”, that is where we begin.",
} as const;

export const verify = {
  title: "We test performance, not just presence.",
  heads: ["What you can see", "What we verify"],
  rows: [
    ["Cameras are installed.", "Do they see what matters, at night?"],
    ["Guards are on duty.", "Do they know what to do in the first five minutes?"],
    ["An emergency plan exists.", "Has anyone carried it out under pressure?"],
    ["The gate is secure.", "Does it hold in an authorised attempt to get past it?"],
  ],
  how: "Day and night inspections. Timed responses. Controlled exercises.",
} as const;

export const depth = {
  weakness: "One critical weakness can outweigh hundreds of satisfactory checks.",
  facts: ["6 stages", "16 security categories", "184 subcategories"],
  coverage: "Every applicable subcategory is audited in full. Exclusions are documented with reasons.",
} as const;

export const receive = {
  title: "What changes once you appoint RAIVAN?",
  steps: [
    {
      name: "Know where you stand",
      text: "A signed, confidential report explains what works and what needs attention. Critical findings are raised immediately.",
    },
    {
      name: "Know what to do",
      text: "A prioritised security plan sets out what to improve, who is responsible and by when.",
    },
    {
      name: "Confirm it’s fixed",
      text: "We return about 90 days after the report. An action is closed only when retesting confirms the fix works.",
    },
  ],
  note: "What already works stays as it is. Reports go only to named recipients.",
} as const;

// An invented extract that shows the form of a finding. Never client material.
export const sheet = {
  mark: "Confidential",
  title: "Roof terrace can be reached from neighbouring roofs",
  rating: "Critical",
  rows: [
    { label: "Observed", value: "No camera or alarm covers the terrace. The stair leads down to the bedrooms.", from: 0 },
    { label: "Tested", value: "Crossed at night in a controlled exercise. No one responded.", from: 0 },
    { label: "Action", value: "Secure the stair door. Extend the alarm and the night patrol to the terrace.", from: 1 },
    { label: "Owner", value: "Estate manager, within 14 days", from: 1 },
    { label: "Retested", value: "Exercise repeated at night. Detected, and answered in time.", from: 2 },
  ],
  status: ["Open", "Assigned", "Closed"],
  note: "How a finding reads in your report.",
} as const;

// Every engagement opens the same way; the three models differ only in what
// follows. Said in that order, there is one choice to understand, not three products.
export const engage = {
  title: "How we work with you.",
  body: "Every engagement starts with the same assessment. How closely we stay afterwards is your choice.",
  start: {
    title: "First, we assess what you have.",
    steps: [
      { when: "To begin", name: "We talk privately", text: "You tell us what you protect and what concerns you. We agree what we will examine." },
      { when: "3 to 4 days", name: "We are on site, day and night", text: "We walk the property, speak to your teams and test how they respond. A plant or warehouse takes 6 to 10 days." },
      { when: "In 4 to 5 weeks", name: "You receive the report", text: "What works, what does not, and a plan to put it right. We brief you on it directly. Larger sites take 7 to 10 weeks." },
    ],
  },
  choice: "Then you choose how closely we stay.",
  models: [
    {
      plain: "We return once.",
      name: "Strategic assessment",
      text: "About 90 days after the report, we come back and retest what was fixed. After that, your team carries on without us.",
      suits: "You have a capable team and want an outside view of it.",
    },
    {
      plain: "We stay for the year.",
      name: "Security partnership",
      text: "One named Lead Auditor follows your progress each month, with an independent re-audit every six months. In a critical incident, a senior RAIVAN leader is on the phone, 24/7.",
      suits: "Your life or business keeps changing: new homes, travel, new staff.",
    },
    {
      plain: "We stay every day.",
      name: "Dedicated oversight",
      text: "A RAIVAN executive oversees your guards, vendors and staff on your behalf, day to day. They answer to you, not to the providers.",
      suits: "You have many providers and no one person in charge of them all.",
    },
  ],
  suitsLabel: "Right for you if",
  note: "Timing is indicative. Scope and fees are agreed confidentially.",
} as const;

export const firmPartners =
  "Qualified specialist partners support technical work outside our core expertise.";

export const header = {
  contact: "Contact",
  signIn: "Sign in",
  signInUrl: "https://audit.raivanglobal.com/auth/signin",
} as const;

export const enquiry = {
  name: "Your name",
  contact: "Email or phone",
  kind: "This is for",
  kinds: ["Myself or my family", "A business"],
  caution: "Please leave security details out of this form. We will discuss them privately.",
  sending: "Sending",
  sentTitle: "Thank you.",
  sent: "Your request has reached us. A senior member of RAIVAN will contact you privately.",
  failed: "This did not send. Please try again, or reply to the person who shared this page with you.",
} as const;
