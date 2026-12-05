// One Pan, One Perfect Omelette — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: exact amounts, timed steps a beginner can follow cold, two
// variations, and the tips are the difference between fluffy and rubbery.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `THE GOLDEN 3-EGG OMELETTE
3 eggs, 15g butter, 30g grated cheddar, 2 tbsp milk, salt, pepper.
1. Whisk eggs, milk, salt 30 sec until uniform.
2. Melt butter on medium heat until foaming.
3. Pour eggs, stir 20 sec, stop when just set underneath.
4. Add cheddar, fold in thirds, slide out after 1 min rest.
Variations: mushroom + thyme; smoked salmon + dill.
Tips: never high heat — the pan should sizzle, not scream; rest 1 min so it stays fluffy and golden, never rubbery.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
