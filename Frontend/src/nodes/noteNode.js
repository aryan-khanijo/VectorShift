// noteNode.js
// A comment/annotation node — no handles, purely for documenting the pipeline.

import { BaseNode } from './BaseNode';

const config = {
  title: 'Note',
  icon: 'note',
  accent: '#64748b',
  fields: [
    {
      name: 'text',
      label: 'Note',
      type: 'textarea',
      default: '',
      rows: 3,
      placeholder: 'Leave a comment...',
    },
  ],
  handles: [],
};

export const NoteNode = (props) => <BaseNode {...props} config={config} />;
