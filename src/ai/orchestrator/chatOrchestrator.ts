import { parseIntentChain } from '../chains/parseIntentChain.js';
import { fetchDataChain } from '../chains/fetchDataChain.js';
import { buildCardsChain } from '../chains/cardBuilderChain.js';
import { checkMissingParamsChain } from '../chains/checkMissingParamsChain.js';

export const chatOrchestrator = async (message: string, sessionState: any) => {
  const { requiredApis, filters } = await parseIntentChain(message);
  console.log('>>>>>>>>>>>requiredApis', requiredApis);
  console.log('>>>>>>>>>>>filters', filters);

  // Merge with existing filters (from previous user answers)
  const mergedFilters = { ...(sessionState.filters || {}), ...filters };

  // 2) Check if required parameters are missing
  const check = await checkMissingParamsChain(requiredApis, mergedFilters);
  if (!check.complete) {
    // Save merged filters so far
    sessionState.filters = mergedFilters;

    return {
      type: 'need_parameters',
      message: check.messageToUser,
      missing: check.missingParams,
    };
  }

  // 3) If all required params are present → call APIs
  const data = await fetchDataChain(requiredApis, mergedFilters);

  // 4) Build cards
  const result = await buildCardsChain(data);

  // Reset state (operation complete)
  sessionState.filters = {};

  return {
    type: 'final_result',
    ...result,
  };
};
