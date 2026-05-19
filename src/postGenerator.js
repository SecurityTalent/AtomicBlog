const adjectives = [
  "Atomic",
  "Digital",
  "Silent",
  "Rapid",
  "Neural",
  "Bold",
  "Smart",
  "Dynamic",
];

const nouns = [
  "Signal",
  "System",
  "Protocol",
  "Engine",
  "Pipeline",
  "Pattern",
  "Network",
  "Cluster",
];

const phrases = [
  "Build small pieces that scale cleanly.",
  "Latency drops when the state stays predictable.",
  "Good defaults remove most of the noise.",
  "Fast feedback loops make better products.",
  "Simple code is easier to evolve under pressure.",
  "Reliable systems depend on boring foundations.",
  "Interfaces improve when intent is obvious.",
  "Small refactors prevent large regressions later.",
];

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function createRandomPost() {
  return {
    title: `${randomItem(adjectives)} ${randomItem(nouns)}`,
    body: randomItem(phrases),
  };
}
