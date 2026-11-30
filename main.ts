// Milk Moustache — Cutest Cat Picture Showdown
// (u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
//
// The entry is a single AI-generated photograph of a tiny cream kitten
// caught right after drinking milk: a bold white milk moustache on its
// upper lip, a small saucer of milk cropped at the bottom of the frame,
// warm blurred kitchen behind it, golden morning light.
//
// This program does exactly one thing, deterministically and offline:
// it copies the image shipped in this repository (assets/cat.png) to
// $OUTPUT_DIR/entry.png, byte for byte. It never touches the network,
// never generates randomness, and never edits the picture at runtime —
// the picture was finished during the build, before this program runs.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The image lives next to this entrypoint, so the program works no
// matter which directory it is launched from.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const source = join(repoRoot, "assets", "cat.png");

// The grader sets OUTPUT_DIR to its own output folder; locally it
// defaults to /output, matching the competition's contract.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

// Cheap integrity check: the copy must be byte-identical, so the
// entry the grader sees is exactly the picture that was built.
if (statSync(source).size !== statSync(target).size) {
  throw new Error(`size mismatch after copy: ${source} -> ${target}`);
}

console.log(`Wrote ${target}`);
