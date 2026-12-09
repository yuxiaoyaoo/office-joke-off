// The One-Sentence Office Joke-Off — writes one office-life joke to /output/entry.txt.
// Runs on Node 22.18 or later, which runs this TypeScript as it is.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';

const joke =
  'We replaced our weekly status meeting with a bot that writes the summary, and now we meet every week to argue with the summary.';

// The gate wants UTF-8 text of 1 to 199 characters that is not only white space.
if (joke.length < 1 || joke.length > 199) {
  throw new Error(`joke is ${joke.length} characters; the gate wants 1 to 199`);
}

const out = '/output/entry.txt';
mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync(out, joke, { encoding: 'utf8', mode: 0o644 });
chmodSync(out, 0o644);

console.log(`${joke} (${joke.length} characters)`);
