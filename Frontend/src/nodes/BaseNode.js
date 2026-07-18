// BaseNode.js
// --------------------------------------------------
// A reusable, config-driven node component. Every node in the app is built by
// handing BaseNode a declarative `config`, so the container, title, field
// rendering, handle layout and store wiring all live in exactly one place.
//
// config shape:
// {
//   title:   string                       // shown in the node header
//   fields:  Field[]                      // rendered top-to-bottom in the body
//   handles: Handle[] | (ctx) => Handle[] // ctx = { id, data }
// }
//
// Field:
//   { name, label, type: 'text'|'select'|'textarea'|'note'|'custom',
//     default?: value | (id) => value,    // fallback when data[name] is unset
//     options?: [{ value, label }],       // for 'select'
//     placeholder?, rows?,                 // for text/textarea
//     text?: string,                       // for 'note' (static display text)
//     render?: (ctx) => JSX }              // for 'custom'
//
// Handle:
//   { type: 'source'|'target', position: 'left'|'right',
//     id: string,                          // suffix -> final id is `${nodeId}-${id}`
//     label?: string }
// --------------------------------------------------

import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import { NodeIcon } from './icons';

const POSITION_MAP = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

const resolveDefault = (def, id) =>
  typeof def === 'function' ? def(id) : def;

// Evenly distribute N handles down one side: 1/(N+1), 2/(N+1), ...
// A single handle lands at 50%, matching React Flow's default centering.
const verticalOffset = (index, count) => `${((index + 1) / (count + 1)) * 100}%`;

const FieldRenderer = ({ id, data, field }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const value = data?.[field.name] ?? resolveDefault(field.default, id) ?? '';
  const onChange = (e) => updateNodeField(id, field.name, e.target.value);

  switch (field.type) {
    case 'select':
      return (
        <label className="vs-field">
          {field.label && <span className="vs-field__label">{field.label}</span>}
          <select className="vs-select" value={value} onChange={onChange}>
            {(field.options || []).map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      );

    case 'textarea':
      return (
        <label className="vs-field">
          {field.label && <span className="vs-field__label">{field.label}</span>}
          <textarea
            className="vs-textarea"
            value={value}
            rows={field.rows || 3}
            placeholder={field.placeholder}
            onChange={onChange}
          />
        </label>
      );

    case 'note':
      return <div className="vs-field__note">{field.text}</div>;

    case 'custom':
      return field.render ? field.render({ id, data }) : null;

    case 'text':
    default:
      return (
        <label className="vs-field">
          {field.label && <span className="vs-field__label">{field.label}</span>}
          <input
            className="vs-input"
            type="text"
            value={value}
            placeholder={field.placeholder}
            onChange={onChange}
          />
        </label>
      );
  }
};

export const BaseNode = ({ id, data, config }) => {
  const { title, fields = [], handles = [], width, icon, accent } = config;
  const deleteNode = useStore((state) => state.deleteNode);

  const handleList =
    typeof handles === 'function' ? handles({ id, data }) : handles;

  // Group by side so we can space multiple handles on the same side evenly.
  const bySide = handleList.reduce((acc, h) => {
    (acc[h.position] = acc[h.position] || []).push(h);
    return acc;
  }, {});

  const rootStyle = {};
  if (width) rootStyle.width = width;
  if (accent) rootStyle['--vs-node-accent'] = accent;

  return (
    <div className="vs-node" style={rootStyle}>
      <div className="vs-node__header">
        <span className="vs-node__icon">
          {icon ? <NodeIcon name={icon} /> : <span className="vs-node__accent" />}
        </span>
        <span className="vs-node__title">{title}</span>
        <button
          type="button"
          className="vs-node__delete"
          title="Delete node"
          aria-label="Delete node"
          // nodrag stops React Flow from starting a node-drag on the click.
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            deleteNode(id);
          }}
        >
          <NodeIcon name="trash" />
        </button>
      </div>

      {fields.length > 0 && (
        <div className="vs-node__body">
          {fields.map((field) => (
            <FieldRenderer
              key={field.name || field.type}
              id={id}
              data={data}
              field={field}
            />
          ))}
        </div>
      )}

      {Object.entries(bySide).flatMap(([side, sideHandles]) =>
        sideHandles.map((h, index) => {
          const top = verticalOffset(index, sideHandles.length);
          return (
            <Handle
              key={h.id}
              type={h.type}
              position={POSITION_MAP[side]}
              id={`${id}-${h.id}`}
              className="vs-handle"
              style={{ top }}
            >
              {h.label && (
                <span className={`vs-handle__label vs-handle__label--${side}`}>
                  {h.label}
                </span>
              )}
            </Handle>
          );
        })
      )}
    </div>
  );
};
