import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

import {
	jeedomRequest,
	getAllEquipments,
	getEquipmentCommands,
} from './GenericFunctions';

import { equipmentOperations } from './descriptions/EquipmentDescription';
import { commandOperations } from './descriptions/CommandDescription';
import { scenarioOperations } from './descriptions/ScenarioDescription';
import { pluginOperations } from './descriptions/PluginDescription';

export class Jeedom implements INodeType {
	description: INodeTypeDescription = {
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

			...equipmentOperations,
			...commandOperations,
			...scenarioOperations,
			...pluginOperations,
		],
	};

	methods = {
		loadOptions: {
			async getEquipments(this: any) {
				const credentials =
					await this.getCredentials('jeedomApi');

				const equipments =
					await getAllEquipments(credentials);

				return equipments.map((eq: any) => ({
					name: eq.name,
					value: eq.id,
				}));
			},
		},
	};

	async execute(
		this: IExecuteFunctions,
	): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();

		const credentials =
			await this.getCredentials('jeedomApi');

		const resource =
			this.getNodeParameter('resource', 0);

		const operation =
			this.getNodeParameter('operation', 0);

		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			let response;

			if (resource === 'equipment') {
				if (operation === 'getAll') {
					response = await getAllEquipments(credentials);
				}

				if (operation === 'getCommands') {
					const equipmentId =
						this.getNodeParameter(
							'equipmentId',
							i,
						) as string;

					response =
						await getEquipmentCommands(
							credentials,
							equipmentId,
						);
				}
			}

			if (resource === 'command') {
				const commandId =
					this.getNodeParameter(
						'commandId',
						i,
					) as string;

				response = await jeedomRequest(
					credentials,
					{
						type: 'cmd',
						id: commandId,
					},
				);
			}

			if (resource === 'scenario') {
				response = await jeedomRequest(
					credentials,
					{
						type: 'scenario',
					},
				);
			}

			returnData.push({
				json: response,
			});
		}

		return [returnData];
	}
}