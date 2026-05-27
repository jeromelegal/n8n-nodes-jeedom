import axios from 'axios';

export async function jeedomRequest(
	credentials: any,
	params: Record<string, any>,
) {
	const url = `${credentials.url}/core/api/jeeApi.php`;

	const response = await axios.get(url, {
		params: {
			apikey: credentials.apiKey,
			...params,
		},
	});

	return response.data;
}

export async function getAllEquipments(credentials: any) {
	return jeedomRequest(credentials, {
		type: 'eqLogic',
	});
}

export async function getEquipmentCommands(
	credentials: any,
	id: string,
) {
	return jeedomRequest(credentials, {
		type: 'cmd',
		eqLogic_id: id,
	});
}