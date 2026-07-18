// mathNode.js

import { BaseNode } from './BaseNode';

const config = {
  title: 'Math',
  icon: 'math',
  accent: '#14b8a6',
  fields: [
    {
      name: 'operation',
      label: 'Operation',
      type: 'select',
      default: 'add',
      options: [
        { value: 'add', label: 'Add (+)' },
        { value: 'subtract', label: 'Subtract (-)' },
        { value: 'multiply', label: 'Multiply (x)' },
        { value: 'divide', label: 'Divide (/)' },
      ],
    },
  ],
  handles: [
    { type: 'target', position: 'left', id: 'a', label: 'a' },
    { type: 'target', position: 'left', id: 'b', label: 'b' },
    { type: 'source', position: 'right', id: 'result', label: 'result' },
  ],
};

export const MathNode = (props) => <BaseNode {...props} config={config} />;
