import { citizenApi } from "../../services/citizenApi.service.js";
import { addressApi } from "../../services/addressApi.service.js";
// import { passportApi } from "../../services/passportApi.service.js";
// import { vehicleApi } from "../../services/vehicleApi.service.js";

export const fetchDataChain = async (requiredApis: string[], filters: any) => {
  const results: any = {};

  for (const api of requiredApis) {
    if (api === "citizenApi") {
      results.citizen = await citizenApi.getByNameAndBirth(filters);
    }
    if (api === "addressApi") {
      results.address = await addressApi.getAddress(filters);
    }
    // if (api === "passportApi") {
    //   results.passport = await passportApi.getDetails(filters);
    // }
    // if (api === "vehicleApi") {
    //   results.vehicle = await vehicleApi.getOwnership(filters);
    // }
  }

  return results;
};
