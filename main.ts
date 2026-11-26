// u-motasimfuad-the-worst-pizza-topping-062c6893 entry (Node 22, standard
// library only): writes one original one-liner pitching a terrible pizza
// topping to /output/entry.txt. The gate takes UTF-8 text of 1 to 200
// characters that is not only white space, and the judge reads exactly the
// bytes written, so no trailing line end is added.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "Try our new Wet Cardboard Pizza, topped with soggy cereal and regret — it tastes exactly like the box it came in, but honestly, the box was the best part.";

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
