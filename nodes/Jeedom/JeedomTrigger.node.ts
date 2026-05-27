import {
	ITriggerFunctions,
	INodeType,
	INodeTypeDescription,
	ITriggerResponse,
} from 'n8n-workflow';

export class JeedomTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Jeedom Trigger',
		name: 'jeedomTrigger',
		icon: 'file:jeedom.svg',
		group: ['trigger'],
		version: 1,
		description: 'Listen for Jeedom events',
		defaults: {
			name: 'Jeedom Trigger',
		},
		inputs: [],
		outputs: ['main'],
		credentials: [
			{
				name: 'jeedomApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Polling Interval',
				name: 'interval',
				type: 'number',
				default: 30,
			},
		],
	};

	async trigger(
		this: ITriggerFunctions,
	): Promise<ITriggerResponse> {
		const interval =
			this.getNodeParameter('interval') as number;

		const timer = setInterval(async () => {
			this.emit([
				this.helpers.returnJsonArray([
					{
						event: 'poll',
						timestamp: Date.now(),
					},
				]),
			]);
		}, interval * 1000);

		async function closeFunction() {
			clearInterval(timer);
		}

		return {
			closeFunction,
		};
	}
}