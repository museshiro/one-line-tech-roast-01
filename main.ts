// One-Line Tech Roast — writes exactly one roast line to /output/entry.txt.
// The line roasts smart TVs: the screen pauses the film you are already
// watching to advertise that very film back to you. The ad's perfect
// customer is someone who has already said yes — and it still won't stop.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My smart TV paused my movie to advertise the movie I was already watching.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
