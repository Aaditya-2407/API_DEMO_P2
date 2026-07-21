

import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { summarizeVideo } from "./summarizer.js";

const rl = readline.createInterface({ input, output });

async function main() {
  const url = await rl.question("Paste a YouTube URL: ");
  rl.close();

  console.log("\nFetching transcript and summarizing... (this can take 10-20s)\n");

  try {
    const notes = await summarizeVideo(url.trim());
    console.log("=== SUMMARY ===\n");
    console.log(notes);
  } catch (err) {
    console.error("Something went wrong:", err.message);
  }
}

main();
