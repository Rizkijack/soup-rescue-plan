// Writes this entry's one rescue plan to /output/entry.txt (MAKEFUN_OUTPUT_DIR when the grader mounts it).
import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pot is far too salty and guests arrive in twenty minutes: rescue it, never discard it.
const STEPS = [
  "1. Stir 2 cups water into the pot with 2 peeled, diced potatoes; simmer partly covered 12 minutes.",
  "2. Add 1 teaspoon sugar and 1 tablespoon lemon juice or vinegar.",
  "3. Taste a spoonful with potato, not just broth; add no salt or stock. Still sharp? Add 1 cup water and simmer 3 minutes.",
  "4. Off the heat, stir in 1/4 cup cream or milk, or 2 tablespoons butter.",
  "5. Add 1 cup frozen peas, cover 2 minutes, then serve hot with bread, passing plain yogurt.",
];
const WHY = "Dilution and extra vegetables lower the salt, and acid, sugar and fat round off what remains.";

const PLAN = [...STEPS, WHY].join("\n");
const TEXT = `${PLAN}\n`;

// The gate rejects anything outside 1..780 characters: check the exact bytes written, not just
// the plan without its final newline, and fail here, loudly, before the grader ever sees it.
const WORDS = PLAN.match(/\S+/g) ?? [];
if (WORDS.length > 120) throw new Error(`plan is ${WORDS.length} words, over the 120-word brief`);
if (TEXT.length < 1 || TEXT.length > 780 || TEXT.trim() === "") throw new Error("plan breaks the 1..780 character gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true, mode: 0o755 });

const file = join(outDir, "entry.txt");
writeFileSync(file, TEXT, { mode: 0o644 });
chmodSync(file, 0o644);

console.log(PLAN);
