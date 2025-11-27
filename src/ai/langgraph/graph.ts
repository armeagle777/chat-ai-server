import { parseIntentChain } from "../chains/parseIntentChain.js";
import { fetchDataChain } from "../chains/fetchDataChain.js";
import { buildCardsChain } from "../chains/cardBuilderChain.js";

export const runGraph = async (input: { message: string }) => {
  const state: any = {
    message: input.message,
    intent: null,
    rawData: null,
    final: null,
  };

  // Node 1 - intent
  state.intent = await parseIntentChain(state.message);

  // Node 2 - data fetch
  state.rawData = await fetchDataChain(
    state.intent.requiredApis,
    state.intent.filters
  );

  // Node 3 - response build
  state.final = await buildCardsChain(state.rawData);

  return state.final;
};
