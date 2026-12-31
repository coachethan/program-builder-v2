import fs from "fs";
import path from "path";
import { RESULT_CLIENTS, MESSAGE_COUNT, SIDE_PHOTOS } from "./landingContent";

// Counts the photos you have uploaded, so you never have to edit a number:
//   public/images/results/result-01.jpg, result-02.jpg ...  (2 per client: before, after)
//   public/images/messages/message-01.jpg ...
//   public/images/side/side-01.jpg ...
// The highest number found is the total. Keep the numbers in order with no gaps, and use .jpg.
function highest(dir: string, prefix: string, fallback: number): number {
  try {
    const files = fs.readdirSync(path.join(process.cwd(), "public", "images", dir));
    const re = new RegExp("^" + prefix + "-(\\d+)\\.jpg$", "i");
    const nums = files.map((f) => { const m = f.match(re); return m ? Number(m[1]) : 0; });
    const max = Math.max(0, ...nums);
    return max > 0 ? max : fallback;
  } catch {
    return fallback;
  }
}

export function getCounts() {
  return {
    results: Math.max(1, Math.ceil(highest("results", "result", RESULT_CLIENTS * 2) / 2)),
    messages: highest("messages", "message", MESSAGE_COUNT),
    side: highest("side", "side", SIDE_PHOTOS),
  };
}
