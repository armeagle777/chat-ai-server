import { z } from "zod";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { llm } from "../llm/llmClient.js";

// Define the type for API requirements
type ApiReqsType = {
  citizenApi: string[];
  addressApi: string[];
  passportApi: string[];
  vehicleApi: string[];
};

// Each API and its required parameters
const apiReqs: ApiReqsType = {
  citizenApi: ["first_name", "last_name", "birth_date"],
  addressApi: ["pnum"],
  passportApi: ["passport_number"],
  vehicleApi: ["pnum"],
};

const MissingParamsSchema = z.object({
  complete: z.boolean(),
  missingParams: z.array(z.string()).optional(),
  messageToUser: z.string().optional()
});

const parser = StructuredOutputParser.fromZodSchema(MissingParamsSchema);

export const checkMissingParamsChain = async (requiredApis: (keyof ApiReqsType)[], filters: Record<string, unknown>) => {
  const neededFields = [...new Set(requiredApis.flatMap((api: keyof ApiReqsType) => apiReqs[api]))];

  const missing = neededFields.filter((field:string) => filters[field] == null);

  if (missing.length === 0) {
    return {
      complete: true,
    };
  }

  // Ask LLM for a user-friendly prompt
  const prompt = `
We need more information from the user to call government APIs.
Missing fields: ${missing.join(", ")}

Write a SHORT and CLEAR message asking the user to provide them.
Return JSON only.

${parser.getFormatInstructions()}
`;

  const response = await llm.invoke(prompt);
  const content = typeof response.content === 'string' ? response.content : JSON.stringify(response.content);
  return parser.parse(content);
};
