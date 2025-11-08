// textNode.js
// Enhanced Text node with dynamic resizing and variable parsing

import { useState, useEffect, useRef, useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import './textNode.css';

/**
 * Parse variables from text in the format {{ variableName }}
 * Returns an array of unique variable names
 */
const parseVariables = (text) => {
  if (!text) return [];
  
  // Match {{ variableName }} pattern
  // Allows for valid JavaScript variable names: letters, numbers, underscore, dollar sign
  // Must start with letter, underscore, or dollar sign
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const matches = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    const variableName = match[1].trim();
    if (variableName && !matches.includes(variableName)) {
      matches.push(variableName);
    }
  }
  
  return matches;
};

export const TextNode = ({ id, data }) => {
  const textareaRef = useRef(null);
  const updateNodeField = useStore(state => state.updateNodeField);
  const updateNodeDimensions = useStore(state => state.updateNodeDimensions);
  
  // Initialize text value from data or default
  const [text, setText] = useState(data?.text || '{{input}}');
  const [nodeDimensions, setNodeDimensions] = useState({ width: 220, height: 120 });
  
  // Parse variables from text
  const variables = useMemo(() => parseVariables(text), [text]);
  
  // Update store when text changes
  useEffect(() => {
    updateNodeField(id, 'text', text);
  }, [text, id, updateNodeField]);
  
  // Calculate node dimensions based on text content
  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      
      // Reset height to auto to get the correct scrollHeight
      textarea.style.height = 'auto';
      
      // Calculate dimensions
      const minWidth = 220;
      const maxWidth = 500;
      const minHeight = 100;
      const headerHeight = 50; // Header + border + padding
      const padding = 32; // Horizontal and vertical padding
      const lineHeight = 22; // Line height for textarea
      const variablesInfoHeight = variables.length > 0 ? 50 : 0; // Space for variables display
      
      // Calculate width based on longest line
      const lines = text.split('\n');
      const longestLine = lines.reduce((max, line) => {
        // Create a temporary span to measure text width accurately
        const tempSpan = document.createElement('span');
        tempSpan.style.visibility = 'hidden';
        tempSpan.style.position = 'absolute';
        tempSpan.style.fontSize = 'var(--font-size-sm)';
        tempSpan.style.fontFamily = 'var(--font-family-base)';
        tempSpan.textContent = line || ' ';
        document.body.appendChild(tempSpan);
        const width = tempSpan.offsetWidth;
        document.body.removeChild(tempSpan);
        return Math.max(max, width);
      }, 0);
      
      const calculatedWidth = Math.max(
        minWidth,
        Math.min(maxWidth, longestLine + padding)
      );
      
      // Calculate height based on scrollHeight (more accurate)
      const textareaHeight = textarea.scrollHeight;
      const calculatedHeight = Math.max(
        minHeight,
        headerHeight + textareaHeight + variablesInfoHeight + padding
      );
      
      const newDimensions = {
        width: calculatedWidth,
        height: calculatedHeight
      };
      
      setNodeDimensions(newDimensions);
      
      // Update node dimensions in store for ReactFlow
      updateNodeDimensions(id, calculatedWidth, calculatedHeight);
      
      // Set textarea height to match content
      textarea.style.height = `${textareaHeight}px`;
    }
  }, [text, id, updateNodeDimensions, variables.length]);
  
  // Set initial dimensions on mount (runs once)
  useEffect(() => {
    // Small delay to ensure textarea is fully rendered
    const timer = setTimeout(() => {
      if (textareaRef.current && nodeDimensions.width === 220 && nodeDimensions.height === 120) {
        // Only calculate if still using default dimensions
        const textarea = textareaRef.current;
        textarea.style.height = 'auto';
        const textareaHeight = Math.max(60, textarea.scrollHeight);
        
        const minWidth = 220;
        const maxWidth = 500;
        const minHeight = 100;
        const headerHeight = 50;
        const padding = 32;
        const currentVariables = parseVariables(text);
        const variablesInfoHeight = currentVariables.length > 0 ? 50 : 0;
        
        const lines = text.split('\n');
        let longestLine = 0;
        lines.forEach(line => {
          const tempSpan = document.createElement('span');
          tempSpan.style.visibility = 'hidden';
          tempSpan.style.position = 'absolute';
          tempSpan.style.fontSize = 'var(--font-size-sm)';
          tempSpan.style.fontFamily = 'var(--font-family-base)';
          tempSpan.textContent = line || ' ';
          document.body.appendChild(tempSpan);
          longestLine = Math.max(longestLine, tempSpan.offsetWidth);
          document.body.removeChild(tempSpan);
        });
        
        const calculatedWidth = Math.max(
          minWidth,
          Math.min(maxWidth, longestLine + padding)
        );
        
        const calculatedHeight = Math.max(
          minHeight,
          headerHeight + textareaHeight + variablesInfoHeight + padding
        );
        
        setNodeDimensions({ width: calculatedWidth, height: calculatedHeight });
        updateNodeDimensions(id, calculatedWidth, calculatedHeight);
        textarea.style.height = `${textareaHeight}px`;
      }
    }, 10);
    
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount
  
  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
  };
  
  // Generate handles for variables
  const inputHandles = useMemo(() => {
    if (variables.length === 0) return [];
    
    return variables.map((variable, index) => {
      // Distribute handles evenly along the left side
      const totalHandles = variables.length;
      const position = totalHandles === 1 
        ? '50%' 
        : `${(index + 1) * (100 / (totalHandles + 1))}%`;
      
      return {
        type: 'target',
        position: Position.Left,
        id: `${id}-${variable}`,
        style: { top: position },
        variable: variable
      };
    });
  }, [variables, id]);
  
  const containerStyle = {
    width: nodeDimensions.width,
    minHeight: nodeDimensions.height,
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--color-bg-card)',
    padding: 'var(--spacing-md)',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: 'var(--shadow-md)',
    transition: 'width var(--transition-base), height var(--transition-base)',
    position: 'relative',
  };
  
  const headerStyle = {
    fontWeight: 'var(--font-weight-semibold)',
    marginBottom: 'var(--spacing-sm)',
    paddingBottom: 'var(--spacing-sm)',
    borderBottom: '2px solid var(--color-border)',
    fontSize: 'var(--font-size-sm)',
    color: 'var(--color-text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--spacing-xs)',
  };
  
  return (
    <div style={containerStyle} className="text-node-container">
      {/* Render input handles for variables */}
      {inputHandles.map((handle) => (
        <Handle
          key={handle.id}
          type="target"
          position={handle.position}
          id={handle.id}
          style={handle.style}
          className="text-node-variable-handle"
        />
      ))}
      
      {/* Header */}
      <div style={headerStyle}>
        <span>Text</span>
        {variables.length > 0 && (
          <span className="text-node-variable-count">
            ({variables.length} {variables.length === 1 ? 'variable' : 'variables'})
          </span>
        )}
      </div>
      
      {/* Body */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)', flex: 1 }}>
        <label className="base-node-field">
          <span className="base-node-field-label">Text</span>
          <textarea
            ref={textareaRef}
            className="textarea text-node-textarea"
            value={text}
            onChange={handleTextChange}
            placeholder="Enter text or use {{variable}}"
            rows={3}
            style={{
              resize: 'none',
              overflow: 'hidden',
              fontFamily: 'var(--font-family-base)',
            }}
          />
        </label>
        
        {/* Show parsed variables */}
        {variables.length > 0 && (
          <div className="text-node-variables-info">
            <div className="text-node-variables-label">Variables:</div>
            <div className="text-node-variables-list">
              {variables.map((variable) => (
                <span key={variable} className="text-node-variable-badge">
                  {`{{${variable}}}`}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </div>
  );
}
