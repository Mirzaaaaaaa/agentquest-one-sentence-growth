import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_SENTENCE =
  "Pair each daily check-in with a 24-hour AgentQuest micro-task, like endorsing a peer's badge, that mints a dated badge on completion so users return daily for new mints.";

if (ENTRY_SENTENCE.length === 0 || ENTRY_SENTENCE.length > 240) {
  throw new Error(`Invalid entry length: ${ENTRY_SENTENCE.length}`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY_SENTENCE, "utf8");
process.stdout.write(`${ENTRY_SENTENCE}\n`);
