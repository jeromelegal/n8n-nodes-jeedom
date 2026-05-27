# n8n-nodes-jeedom

Community node for Jeedom home automation.

## Features

- Device discovery
- Command execution
- Scenario execution
- Plugin access
- Trigger node

## Installation

```bash
npm install n8n-nodes-jeedom

## Arborescence

n8n-nodes-jeedom/
├── package.json
├── tsconfig.json
├── gulpfile.js
├── README.md
├── .gitignore
├── credentials/
│   └── JeedomApi.credentials.ts
├── nodes/
│   └── Jeedom/
│       ├── Jeedom.node.ts
│       ├── JeedomTrigger.node.ts
│       ├── GenericFunctions.ts
│       ├── interfaces.ts
│       └── descriptions/
│           ├── EquipmentDescription.ts
│           ├── CommandDescription.ts
│           ├── ScenarioDescription.ts
│           └── PluginDescription.ts