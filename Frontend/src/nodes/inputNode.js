// inputNode.js

import { BaseNode } from './BaseNode';

const config = {
  title: 'Input',
  icon: 'input',
  accent: '#10b981',
  fields: [
    {
      name: 'inputName',
      label: 'Name',
      type: 'text',
      default: (id) => id.replace('customInput-', 'input_'),
    },
    {
      name: 'inputType',
      label: 'Type',
      type: 'select',
      default: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' },
      ],
    },
  ],
  handles: [{ type: 'source', position: 'right', id: 'value' }],
};

export const InputNode = (props) => <BaseNode {...props} config={config} />;
