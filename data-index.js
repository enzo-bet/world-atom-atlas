// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  element: { n: "Chemical elements", count: 164, min: 1, person: 0, f: ["Discovered by", "Group", "Period"] },
  isotope: { n: "Isotopes", count: 254, min: 5, person: 0, f: ["Decays to", "Discovered by"] },
  molecule: { n: "Molecules and compounds", count: 1873, min: 25, person: 0, f: ["Made of", "Discovered by", "Used for"] },
  particle: { n: "Subatomic particles", count: 61, min: 6, person: 0, f: ["Discovered by", "Made of"] },
  reaction: { n: "Chemical and nuclear reactions", count: 425, min: 6, person: 0, f: ["Named after", "Discovered by"] },
  reactor: { n: "Nuclear reactor types", count: 126, min: 4, person: 0, f: ["Fuel", "Made by"] },
  plant: { n: "Nuclear power plants", count: 303, min: 5, person: 0, f: ["Operator", "Reactor type", "Location"] },
  event: { n: "Nuclear accidents and tests", count: 86, min: 6, person: 0, f: ["Location"] },
  law: { n: "Laws and theories of physics and chemistry", count: 252, min: 6, person: 0, f: ["Named after", "Discovered by", "Field"] },
  force: { n: "Forces and physical quantities", count: 57, min: 25, person: 0, f: ["Unit", "Symbol"] },
  unit: { n: "Units of measurement", count: 546, min: 12, person: 0, f: ["Measures", "Symbol", "Named after"] },
  experiment: { n: "Famous experiments", count: 150, min: 6, person: 0, f: ["Performed by", "Field"] },
  chemist: { n: "Chemists", count: 543, min: 30, person: 1, f: ["Known for", "Awards", "Field"] },
  physicist: { n: "Physicists", count: 678, min: 40, person: 1, f: ["Known for", "Awards", "Field"] }
};
