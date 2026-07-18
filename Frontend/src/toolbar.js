// toolbar.js

import { DraggableNode } from './draggableNode';

// A single list drives the toolbar. `type` must match the keys registered in
// ui.js `nodeTypes`; `icon`/`accent` mirror each node's own config so the
// palette reads consistently with the nodes on the canvas.
const NODE_TYPES = [
  { type: 'customInput', label: 'Input', icon: 'input', accent: '#10b981' },
  { type: 'llm', label: 'LLM', icon: 'llm', accent: '#8b5cf6' },
  { type: 'customOutput', label: 'Output', icon: 'output', accent: '#f59e0b' },
  { type: 'text', label: 'Text', icon: 'text', accent: '#4f46e5' },
  { type: 'filter', label: 'Filter', icon: 'filter', accent: '#06b6d4' },
  { type: 'transform', label: 'Transform', icon: 'transform', accent: '#ec4899' },
  { type: 'api', label: 'API Call', icon: 'api', accent: '#3b82f6' },
  { type: 'math', label: 'Math', icon: 'math', accent: '#14b8a6' },
  { type: 'note', label: 'Note', icon: 'note', accent: '#64748b' },
];

export const PipelineToolbar = () => {
  return (
    <div className="vs-toolbar">
      <p className="vs-toolbar__title">Pipeline Nodes</p>
      <div className="vs-toolbar__items">
        {NODE_TYPES.map((node) => (
          <DraggableNode
            key={node.type}
            type={node.type}
            label={node.label}
            icon={node.icon}
            accent={node.accent}
          />
        ))}
      </div>
    </div>
  );
};
