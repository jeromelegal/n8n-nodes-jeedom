"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commandOperations = void 0;
exports.commandOperations = [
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
//# sourceMappingURL=CommandDescription.js.map