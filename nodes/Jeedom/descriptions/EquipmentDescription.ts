import { INodeProperties } from 'n8n-workflow';

export const equipmentOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['equipment'],
			},
		},
		options: [
			{
				name: 'Get All',
				value: 'getAll',
			},
			{
				name: 'Get Commands',
				value: 'getCommands',
			},
		],
		default: 'getAll',
	},
];