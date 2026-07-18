// textNode.js
// --------------------------------------------------
// Text node built on the BaseNode abstraction, plus two bits of custom logic:
//   1. an auto-resizing textarea (width + height grow with content)
//   2. live `{{ variable }}` parsing that renders a labeled target handle on the
//      left for each unique, valid variable name.
// --------------------------------------------------

import { useEffect, useLayoutEffect, useRef } from 'react';
import { useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const DEFAULT_TEXT = '{{input}}';

// Size bounds so the node stays usable no matter how much (or little) is typed.
const MIN_WIDTH = 210;
const MAX_WIDTH = 480;
const MIN_HEIGHT = 60;
const MAX_HEIGHT = 320;

const VAR_PATTERN = /\{\{([^{}]*)\}\}/g;
const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

// Extract unique, valid JS identifiers wrapped in {{ }}. Whitespace inside the
// braces is trimmed; invalid names (e.g. "1x", "a b") are ignored.
export const parseVariables = (text) => {
  const seen = new Set();
  const vars = [];
  let match;
  VAR_PATTERN.lastIndex = 0;
  while ((match = VAR_PATTERN.exec(text)) !== null) {
    const name = match[1].trim();
    if (IDENTIFIER.test(name) && !seen.has(name)) {
      seen.add(name);
      vars.push(name);
    }
  }
  return vars;
};

// Estimate a comfortable width from the longest line of text.
const measureWidth = (text) => {
  const longest = text
    .split('\n')
    .reduce((max, line) => Math.max(max, line.length), 0);
  const px = 40 + longest * 8; // rough monospace-ish estimate + padding
  return Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, px));
};

const AutoTextArea = ({ id, value, width }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const ref = useRef(null);

  // Grow/shrink height to fit content, clamped to sensible bounds.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(
      MIN_HEIGHT,
      Math.min(MAX_HEIGHT, el.scrollHeight)
    )}px`;
  }, [value, width]);

  return (
    <label className="vs-field">
      <span className="vs-field__label">Text</span>
      <textarea
        ref={ref}
        className="vs-textarea"
        value={value}
        onChange={(e) => updateNodeField(id, 'text', e.target.value)}
      />
    </label>
  );
};

export const TextNode = ({ id, data }) => {
  const updateNodeInternals = useUpdateNodeInternals();
  const text = data?.text ?? DEFAULT_TEXT;
  const variables = parseVariables(text);
  const width = measureWidth(text);

  // React Flow caches handle positions; recompute them whenever the set of
  // variable handles changes (or the node resizes).
  const varsKey = variables.join('|');
  useEffect(() => {
    updateNodeInternals(id);
  }, [id, varsKey, width, updateNodeInternals]);

  const config = {
    title: 'Text',
    icon: 'text',
    accent: '#4f46e5',
    width,
    fields: [
      {
        name: 'text',
        type: 'custom',
        render: ({ id: nodeId }) => (
          <AutoTextArea id={nodeId} value={text} width={width} />
        ),
      },
    ],
    handles: [
      ...variables.map((name) => ({
        type: 'target',
        position: 'left',
        id: `var-${name}`,
        label: name,
      })),
      { type: 'source', position: 'right', id: 'output' },
    ],
  };

  return <BaseNode id={id} data={data} config={config} />;
};
