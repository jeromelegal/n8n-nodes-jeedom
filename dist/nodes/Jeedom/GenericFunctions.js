"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jeedomRequest = jeedomRequest;
exports.getAllEquipments = getAllEquipments;
exports.getEquipmentCommands = getEquipmentCommands;
const axios_1 = __importDefault(require("axios"));
async function jeedomRequest(credentials, params) {
    const url = `${credentials.url}/core/api/jeeApi.php`;
    const response = await axios_1.default.get(url, {
        params: {
            apikey: credentials.apiKey,
            ...params,
        },
    });
    return response.data;
}
async function getAllEquipments(credentials) {
    return jeedomRequest(credentials, {
        type: 'eqLogic',
    });
}
async function getEquipmentCommands(credentials, id) {
    return jeedomRequest(credentials, {
        type: 'cmd',
        eqLogic_id: id,
    });
}
//# sourceMappingURL=GenericFunctions.js.map