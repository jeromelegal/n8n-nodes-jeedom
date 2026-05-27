"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JeedomApi = void 0;
class JeedomApi {
    constructor() {
        this.name = 'jeedomApi';
        this.displayName = 'Jeedom API';
        this.documentationUrl = 'https://doc.jeedom.com';
        this.properties = [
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
}
exports.JeedomApi = JeedomApi;
//# sourceMappingURL=JeedomApi.credentials.js.map