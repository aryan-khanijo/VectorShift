// apiNode.js

import { BaseNode } from './BaseNode';

const config = {
  title: 'API Call',
  icon: 'api',
  accent: '#3b82f6',
  fields: [
    {
      name: 'method',
      label: 'Method',
      type: 'select',
      default: 'GET',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'DELETE', label: 'DELETE' },
      ],
    },
    {
      name: 'url',
      label: 'URL',
      type: 'text',
      default: 'https://api.example.com',
      placeholder: 'https://...',
    },
  ],
  handles: [
    { type: 'target', position: 'left', id: 'body', label: 'body' },
    { type: 'source', position: 'right', id: 'response', label: 'response' },
  ],
};

export const APINode = (props) => <BaseNode {...props} config={config} />;
