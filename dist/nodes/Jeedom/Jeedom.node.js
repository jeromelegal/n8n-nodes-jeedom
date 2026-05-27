"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Jeedom = void 0;
const GenericFunctions_1 = require("./GenericFunctions");
const EquipmentDescription_1 = require("./descriptions/EquipmentDescription");
const CommandDescription_1 = require("./descriptions/CommandDescription");
const ScenarioDescription_1 = require("./descriptions/ScenarioDescription");
const PluginDescription_1 = require("./descriptions/PluginDescription");
class Jeedom {
    constructor() {
        this.description = {
            displayName: 'Jeedom',
            name: 'jeedom',
            icon: 'file:jeedom.svg',
            group: ['transform'],
            version: 1,
            description: 'Control Jeedom',
            defaults: {
                name: 'Jeedom',
            },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'jeedomApi',
                    required: true,
                },
            ],
            properties: [
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    options: [
                        {
                            name: 'Equipment',
                            value: 'equipment',
                        },
                        {
                            name: 'Command',
                            value: 'command',
                        },
                        {
                            name: 'Scenario',
                            value: 'scenario',
                        },
                        {
                            name: 'Plugin',
                            value: 'plugin',
                        },
                    ],
                    default: 'equipment',
                },
                ...EquipmentDescription_1.equipmentOperations,
                ...CommandDescription_1.commandOperations,
                ...ScenarioDescription_1.scenarioOperations,
                ...PluginDescription_1.pluginOperations,
            ],
        };
        this.methods = {
            loadOptions: {
                async getEquipments() {
                    const credentials = await this.getCredentials('jeedomApi');
                    const equipments = await (0, GenericFunctions_1.getAllEquipments)(credentials);
                    return equipments.map((eq) => ({
                        name: eq.name,
                        value: eq.id,
                    }));
                },
            },
        };
    }
    async execute() {
        const items = this.getInputData();
        const credentials = await this.getCredentials('jeedomApi');
        const resource = this.getNodeParameter('resource', 0);
        const operation = this.getNodeParameter('operation', 0);
        const returnData = [];
        for (let i = 0; i < items.length; i++) {
            let response;
            if (resource === 'equipment') {
                if (operation === 'getAll') {
                    response = await (0, GenericFunctions_1.getAllEquipments)(credentials);
                }
                if (operation === 'getCommands') {
                    const equipmentId = this.getNodeParameter('equipmentId', i);
                    response =
                        await (0, GenericFunctions_1.getEquipmentCommands)(credentials, equipmentId);
                }
            }
            if (resource === 'command') {
                const commandId = this.getNodeParameter('commandId', i);
                response = await (0, GenericFunctions_1.jeedomRequest)(credentials, {
                    type: 'cmd',
                    id: commandId,
                });
            }
            if (resource === 'scenario') {
                response = await (0, GenericFunctions_1.jeedomRequest)(credentials, {
                    type: 'scenario',
                });
            }
            returnData.push({
                json: response,
            });
        }
        return [returnData];
    }
}
exports.Jeedom = Jeedom;
//# sourceMappingURL=Jeedom.node.js.map