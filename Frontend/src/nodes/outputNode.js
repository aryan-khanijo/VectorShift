// outputNode.js

import { BaseNode } from './BaseNode';

const config = {
  title: 'Output',
  icon: 'output',
  accent: '#f59e0b',
  fields: [
    {
      name: 'outputName',
      label: 'Name',
      type: 'text',
      default: (id) => id.replace('customOutput-', 'output_'),
    },
    {
      name: 'outputType',
      label: 'Type',
      type: 'select',
      default: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'Image' },
      ],
    },
  ],
  handles: [{ type: 'target', position: 'left', id: 'value' }],
};

export const OutputNode = (props) => <BaseNode {...props} config={config} />;
