import {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class JeedomApi implements ICredentialType {
	name = 'jeedomApi';

	displayName = 'Jeedom API';

	documentationUrl = 'https://doc.jeedom.com';

	properties: INodeProperties[] = [
		{
			displayName: 'Jeedom URL',
			name: 'url',
			type: 'string',
			default: '',
			placeholder: 'http://192.168.2.38',
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
		},
	];
}