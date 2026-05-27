"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JeedomTrigger = void 0;
class JeedomTrigger {
    constructor() {
        this.description = {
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
    }
    async trigger() {
        const interval = this.getNodeParameter('interval');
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
exports.JeedomTrigger = JeedomTrigger;
//# sourceMappingURL=JeedomTrigger.node.js.map