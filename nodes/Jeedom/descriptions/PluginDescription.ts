import { INodeProperties } from 'n8n-workflow';

export const pluginOperations: INodeProperties[] = [
	{
		displayName: 'Plugin Endpoint',
		name: 'endpoint',
		type: 'string',
		default: '',
		displayOptions: {
			show: {
				resource: ['plugin'],
			},
		},
	},
];