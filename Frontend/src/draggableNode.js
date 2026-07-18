// draggableNode.js

import { NodeIcon } from './nodes/icons';

export const DraggableNode = ({ type, label, icon, accent }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={`vs-chip ${type}`}
      style={accent ? { '--vs-node-accent': accent } : undefined}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span className="vs-chip__icon">
        {icon ? <NodeIcon name={icon} /> : <span className="vs-chip__dot" />}
      </span>
      <span>{label}</span>
    </div>
  );
};
