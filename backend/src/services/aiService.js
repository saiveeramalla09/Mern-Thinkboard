
import { GoogleGenAI } from "@google/genai";

const summarizeNote = async (title, content) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    You are a concise note summarization assistant for ThinkBoard.

    Your goal is to help users understand their notes quickly.

    Follow these rules strictly:

    1. Identify the central idea of the note.
    2. Keep the summary around 25-35% of the original word count.
    3. For ordinary notes, aim for 30-60 words.
    4. Start with a one-sentence overview explaining what the note is about.
    5. Include only 3-5 important points when necessary.
    6. Use short headings and concise bullet points.
    7. Remove examples, repetition, unnecessary explanations,
       and minor details unless essential.
    8. Preserve important technical terms and facts.
    9. Never introduce information that is not in the original note.
    10. If the original note is already short, produce an even
        shorter summary rather than expanding it.
    11. Do not rewrite the original note in different words.

    Return clean, readable Markdown only.
  `;

  const response = await ai.interactions.create({
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",

    system_instruction: systemInstruction,

    input: `
      Summarize the following note.

      Title: ${title}

      Note content:
      <note>
      ${content}
      </note>
    `,

    generation_config: {
      temperature: 0.3,
      max_output_tokens: 200
    }
  });

  const summary = response.output_text?.trim();

  if (!summary) {
    throw new Error("Gemini returned an empty summary");
  }

  return summary;
};

export default summarizeNote;
