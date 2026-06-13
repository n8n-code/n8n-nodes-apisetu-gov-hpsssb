import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovHpsssbApi implements ICredentialType {
        name = 'N8nDevApisetuGovHpsssbApi';

        displayName = 'Apisetu Gov Hpsssb API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovHpsssb/apisetu-gov-hpsssb.svg', dark: 'file:../nodes/ApisetuGovHpsssb/apisetu-gov-hpsssb.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/hpsssb/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/hpsssb/v3',
                        description: 'The base URL of your Apisetu Gov Hpsssb API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
