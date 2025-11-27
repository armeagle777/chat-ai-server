import { z } from 'zod';
import { StructuredOutputParser } from '@langchain/core/output_parsers';
import { llm } from '../llm/llmClient.js';

const intentSchema = z.object({
  requiredApis: z.array(z.enum(['citizenApi', 'addressApi', 'passportApi', 'vehicleApi'])),
  filters: z.record(z.string(), z.unknown()),
});

const parser = StructuredOutputParser.fromZodSchema(intentSchema);

export const parseIntentChain = async (userQuery: string) => {
  const prompt = `
You are a government data assistant.

Task:
1. Figure out which APIs are needed: citizenApi, addressApi, passportApi, vehicleApi.
2. Extract structured "filters" required to call those APIs.

Return JSON ONLY in this format.

User message:
"""${userQuery}"""

${parser.getFormatInstructions()}
`;

  const response = await llm.invoke(prompt);
  return parser.parse(response.content as string);
};
