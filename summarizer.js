

import { GoogleGenAI } from "@google/genai";
import { fetchTranscript } from "youtube-transcript-plus";
import "dotenv/config";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function getTranscriptText(youtubeUrl) {
  const segments = await fetchTranscript(youtubeUrl);
  return segments.map((seg) => seg.text).join(" ");
}

export async function summarizeVideo(youtubeUrl) {
  if (!youtubeUrl || !youtubeUrl.includes("youtu")) {
    throw new Error("That doesn't look like a valid YouTube URL.");
  }

  const transcript = await getTranscriptText(youtubeUrl);

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: `Here is a video transcript:\n\n${transcript}`,
    config: {
      systemInstruction:
        "You are a note-taking assistant. Summarize the transcript into: " +
        "1) a 2-line overview, 2) 5 key bullet points, 3) any actionable takeaways. " +
        "Be concise, no fluff.",
    },
  });

  return response.text;
}
