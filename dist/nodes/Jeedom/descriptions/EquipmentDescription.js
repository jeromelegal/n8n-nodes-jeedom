"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.equipmentOperations = void 0;
exports.equipmentOperations = [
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
//# sourceMappingURL=EquipmentDescription.js.map