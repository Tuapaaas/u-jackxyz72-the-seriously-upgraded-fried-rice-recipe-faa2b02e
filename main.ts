import { mkdirSync, rmSync, readdirSync, writeFileSync } from "node:fs";

const recipe = `GOLDEN-YOLK FRIED RICE — brown-butter miso glaze, chilli crunch
Serves 2. Sauce: 1 tbsp light soy, 1 tbsp kecap manis, 1 tsp white miso, 1 tsp rice vinegar, 1/2 tsp sugar. Protein: 150g diced chicken thigh. Veg: 80g peas, 1 spring onion. Egg: 2 (1 yolk for rice, 1 whole). Aromatics: 3 garlic cloves, 1 tsp grated ginger.
1. Toss 300g cold day-old rice with 1 egg yolk till grains turn gold.
2. Heat wok on high 2 min, add 1 tbsp oil; fry chicken 3 min till browned, remove.
3. Brown 1 tbsp butter (1 min); add garlic & ginger 30 sec.
4. Add rice, press flat, leave 90 sec to char; toss, repeat once.
5. Push aside, scramble 1 egg 45 sec, add sauce, chicken & peas, toss 1 min.
6. Top with spring onion, chilli crisp.
Variations: swap chicken for 150g prawns; add 50g kimchi.
Tips: 1) Cold rice only — warm rice steams, clumps. 2) Never crowd the wok — batches char, crowds stew. 3) Sauce around the wok edge, not on rice, so it caramelises, never soaks.`;

mkdirSync("/output", { recursive: true });
for (const entry of readdirSync("/output")) {
  rmSync(`/output/${entry}`, { recursive: true, force: true });
}
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt — ${recipe.length} characters (gate: 1-1000)`);
