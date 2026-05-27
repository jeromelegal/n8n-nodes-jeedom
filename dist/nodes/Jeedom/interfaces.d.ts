export interface JeedomCredentials {
    url: string;
    apiKey: string;
}
export interface JeedomDevice {
    id: string;
    name: string;
    type: string;
}
export interface JeedomCommand {
    id: string;
    name: string;
    type: string;
    subType: string;
}
