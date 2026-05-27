import { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';
export declare class Jeedom implements INodeType {
    description: INodeTypeDescription;
    methods: {
        loadOptions: {
            getEquipments(this: any): Promise<any>;
        };
    };
    execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]>;
}
