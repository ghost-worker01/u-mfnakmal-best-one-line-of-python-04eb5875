// Entry for make.fun bounty "Best One Line of Python".
// Writes the one-line Python entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: the line seeds its own RNG, so every run writes the exact same bytes.
// The entry itself lives in the LINE constant below; entry.txt is its only output.
// What the line proves (the 100-prisoners paradox): 100 prisoners, each may open only
// 50 of 100 boxes, yet following the loop printed on each slip frees them ALL 31.1% of
// the time — while opening 50 boxes at random frees them 0.0% of the time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = `import random as r;r.seed(5);print({'loop-strategy':round(sum(all((c:=[x:=p]+[x:=b[x]for _ in range(50)]).count(p)>1 for p in range(100))for b in[r.sample(range(100),100)for _ in range(1000)])/10,1),'random-guess':round(.5**100,25)})
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
