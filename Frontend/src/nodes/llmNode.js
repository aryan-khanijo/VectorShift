// llmNode.js

import { BaseNode } from './BaseNode';

const config = {
  title: 'LLM',
  icon: 'llm',
  accent: '#8b5cf6',
  fields: [{ type: 'note', text: 'This is a LLM.' }],
  handles: [
    { type: 'target', position: 'left', id: 'system', label: 'system' },
    { type: 'target', position: 'left', id: 'prompt', label: 'prompt' },
    { type: 'source', position: 'right', id: 'response', label: 'response' },
  ],
};

export const LLMNode = (props) => <BaseNode {...props} config={config} />;
