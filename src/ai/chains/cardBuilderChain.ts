import { z } from "zod";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { llm } from "../llm/llmClient.js";

const cardSchema = z.object({
  text: z.string(),
  cards: z.array(z.object({
    title: z.string(),
    fields: z.record(z.string(), z.string()),
  })),
});

const parser = StructuredOutputParser.fromZodSchema(cardSchema);

export const buildCardsChain = async (payload: any) => {
  const prompt = `
You are preparing data for a React UI.

Input is JSON from various government APIs.

Return:
- "text": human readable explanation
- "cards": array of {title, fields}, where fields is a map label→value

Do NOT include HTML, just plain text and JSON.

API JSON:
${JSON.stringify(payload)}

${parser.getFormatInstructions()}
`;

  const response = await llm.invoke(prompt);
  return parser.parse(response.content as string);
};
