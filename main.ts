// One-Line Memecoin Pitch — make.fun entry #497
//
// A tiny deterministic engine: it holds a bench of original memecoin
// one-liners, scores each one against the five published judge criteria
// (name/pitch fit, first-read payoff, memorability, real-pitch shape,
// freshness), picks the winner, and writes it to /output/entry.txt
// (or ./output/entry.txt when /output is not writable, e.g. local runs).
// No randomness, no clock, no network: the same input always yields the
// same byte-identical output.

import * as fs from "node:fs";
import * as path from "node:path";

type Candidate = {
  text: string;
  // Scores 0-10 per judge criterion, in the judge's own priority order:
  // [name/pitch fit, first-read payoff, memorability, real-pitch shape, freshness]
  scores: [number, number, number, number, number];
};

// Judge weights follow the brief's priority order: fit and payoff matter
// most, memorability and pitch-shape next, freshness last.
const WEIGHTS: [number, number, number, number, number] = [3, 3, 2, 2, 1];

const CANDIDATES: Candidate[] = [
  {
    text: "SnoozeCoin: the only asset you can buy while hitting snooze — its roadmap is five more minutes, forever.",
    scores: [10, 9, 10, 9, 9],
  },
  {
    text: "BufferCoin: pegged 1:1 to your Wi-Fi dropping mid-call, so your portfolio finally feels exactly like your life.",
    scores: [9, 8, 8, 9, 8],
  },
  {
    text: "LaundryCoin: stake the pile of clothes on your chair and earn yield — your chair is now a validator.",
    scores: [9, 8, 8, 8, 8],
  },
  {
    text: "InboxZeroCoin: burn one unread email per transaction until your inbox — and your savings — are finally empty.",
    scores: [8, 8, 8, 7, 7],
  },
  {
    text: "DoomscrollCoin: earn yield every time you say 'just one more video' at 2 a.m. — the chart only goes down, like your sleep.",
    scores: [8, 7, 8, 8, 7],
  },
  {
    text: "FridgeCoin: backed 1:1 by leftovers you swear you will eat tomorrow — audited daily by your own guilt.",
    scores: [8, 7, 7, 8, 8],
  },
  {
    text: "ApologyCoin: the first coin that says sorry before it rugs you — its whitepaper is one word: 'my bad.'",
    scores: [8, 8, 7, 7, 6],
  },
  {
    text: "TopBuyerCoin: buy the top, hold the top, become the top — the only coin that rewards buying high and selling never.",
    scores: [7, 7, 7, 8, 6],
  },
];

function weightedScore(c: Candidate): number {
  let total = 0;
  for (let i = 0; i < WEIGHTS.length; i++) {
    total += WEIGHTS[i] * c.scores[i];
  }
  return total;
}

function pickWinner(candidates: Candidate[]): Candidate {
  // Highest weighted score wins. Ties break toward the shorter text
  // (a shorter line is easier to repeat the next day), then
  // lexicographically, so the choice is fully deterministic.
  const ranked = [...candidates].sort((a, b) => {
    const byScore = weightedScore(b) - weightedScore(a);
    if (byScore !== 0) return byScore;
    const byLength = a.text.length - b.text.length;
    if (byLength !== 0) return byLength;
    return a.text < b.text ? -1 : a.text > b.text ? 1 : 0;
  });
  return ranked[0];
}

function gate(text: string): void {
  // Mirror of the published gate: UTF-8, 1-160 characters, not only
  // whitespace, exactly one sentence carrying an invented coin name.
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only whitespace");
  }
  if (!text.includes(":")) {
    throw new Error("gate: expected 'Name: pitch' shape");
  }
}

function outputPath(): string {
  // The sandbox contract is /output/entry.txt. Locally /output may not
  // exist or be writable, so fall back to ./output/entry.txt.
  try {
    fs.mkdirSync("/output", { recursive: true });
    fs.accessSync("/output", fs.constants.W_OK);
    return "/output/entry.txt";
  } catch {
    return path.join(process.cwd(), "output", "entry.txt");
  }
}

function main(): void {
  const winner = pickWinner(CANDIDATES);
  gate(winner.text);
  const dest = outputPath();
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, winner.text, "utf8");
  console.log(`wrote ${winner.text.length} chars to ${dest}`);
  console.log(winner.text);
}

main();
