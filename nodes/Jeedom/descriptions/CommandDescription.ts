import { INodeProperties } from 'n8n-workflow';

export const commandOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['command'],
			},
		},
		options: [
			{
				name: 'Execute',
				value: 'execute',
			},
			{
				name: 'Get State',
				value: 'getState',
			},
		],
		default: 'execute',
	},
	{
		displayName: 'Command ID',
		name: 'commandId',
		type: 'string',
		default: '',
	},
];