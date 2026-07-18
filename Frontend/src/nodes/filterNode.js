// filterNode.js

import { BaseNode } from './BaseNode';

const config = {
  title: 'Filter',
  icon: 'filter',
  accent: '#06b6d4',
  fields: [
    {
      name: 'condition',
      label: 'Keep where',
      type: 'text',
      default: 'value != null',
      placeholder: 'value > 0',
    },
  ],
  handles: [
    { type: 'target', position: 'left', id: 'input', label: 'in' },
    { type: 'source', position: 'right', id: 'output', label: 'out' },
  ],
};

export const FilterNode = (props) => <BaseNode {...props} config={config} />;
