// transformNode.js

import { BaseNode } from './BaseNode';

const config = {
  title: 'Transform',
  icon: 'transform',
  accent: '#ec4899',
  fields: [
    {
      name: 'operation',
      label: 'Operation',
      type: 'select',
      default: 'uppercase',
      options: [
        { value: 'uppercase', label: 'Uppercase' },
        { value: 'lowercase', label: 'Lowercase' },
        { value: 'trim', label: 'Trim' },
        { value: 'reverse', label: 'Reverse' },
      ],
    },
  ],
  handles: [
    { type: 'target', position: 'left', id: 'input', label: 'in' },
    { type: 'source', position: 'right', id: 'output', label: 'out' },
  ],
};

export const TransformNode = (props) => <BaseNode {...props} config={config} />;
