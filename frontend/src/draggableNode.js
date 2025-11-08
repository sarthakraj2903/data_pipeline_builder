// draggableNode.js

import './draggableNode.css';

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    // Get node color based on type
    const getNodeColor = (nodeType) => {
      const colorMap = {
        'customInput': 'var(--color-info)',
        'llm': 'var(--color-primary)',
        'customOutput': 'var(--color-success)',
        'text': 'var(--color-warning)',
        'conditional': '#8b5cf6',
        'transform': '#ec4899',
        'merge': '#06b6d4',
        'split': '#f59e0b',
        'filter': '#ef4444',
      };
      return colorMap[nodeType] || 'var(--color-primary)';
    };
  
    return (
      <div
        className="draggable-node"
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => {
          event.target.style.cursor = 'grab';
          event.target.style.transform = 'scale(1)';
        }}
        style={{ 
          '--node-color': getNodeColor(type)
        }}
        draggable
      >
          <div className="draggable-node-content">
            <span className="draggable-node-label">{label}</span>
          </div>
      </div>
    );
  };
  