import { INodeProperties } from 'n8n-workflow';

export const scenarioOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['scenario'],
			},
		},
		options: [
			{
				name: 'Run',
				value: 'run',
			},
		],
		default: 'run',
	},
];