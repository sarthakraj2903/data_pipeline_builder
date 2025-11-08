// BaseNode.js
// Abstract base component for all pipeline nodes
// Provides common structure, styling, and field/handle management

import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import './BaseNode.css';

/**
 * BaseNode - A flexible, reusable node component
 * 
 * @param {Object} props
 * @param {string} props.id - Unique node ID
 * @param {Object} props.data - Node data from ReactFlow
 * @param {string} props.title - Node title/header text
 * @param {Array} props.handles - Array of handle configurations
 *   - {type: 'source'|'target', position: Position, id: string, style?: Object, label?: string}
 * @param {Array} props.fields - Array of field configurations
 *   - {key: string, type: 'text'|'select', label: string, defaultValue: any, options?: Array, placeholder?: string}
 * @param {ReactNode} props.children - Optional custom content to render in body
 * @param {Object} props.containerStyle - Optional custom container styles
 * @param {Object} props.headerStyle - Optional custom header styles
 * @param {Object} props.bodyStyle - Optional custom body styles
 */
export const BaseNode = ({ 
  id, 
  data, 
  title = 'Node',
  handles = [],
  fields = [],
  children = null,
  containerStyle = {},
  headerStyle = {},
  bodyStyle = {}
}) => {
  // Initialize state for all fields
  const [fieldValues, setFieldValues] = useState(() => {
    const initial = {};
    fields.forEach(field => {
      initial[field.key] = data?.[field.key] ?? field.defaultValue ?? '';
    });
    return initial;
  });

  // Update field values when data changes
  useEffect(() => {
    if (data) {
      const updated = {};
      fields.forEach(field => {
        if (data[field.key] !== undefined) {
          updated[field.key] = data[field.key];
        }
      });
      if (Object.keys(updated).length > 0) {
        setFieldValues(prev => ({ ...prev, ...updated }));
      }
    }
  }, [data, fields]);

  // Get updateNodeField from store
  const updateNodeField = useStore(state => state.updateNodeField);

  // Handle field value changes
  const handleFieldChange = (key, value) => {
    setFieldValues(prev => {
      const updated = { ...prev, [key]: value };
      // Update the node data in the store
      updateNodeField(id, key, value);
      return updated;
    });
  };

  // Default styles
  const defaultContainerStyle = {
    width: 220,
    minHeight: 100,
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--color-bg-card)',
    padding: 'var(--spacing-md)',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: 'var(--shadow-md)',
    transition: 'all var(--transition-base)',
    position: 'relative',
    ...containerStyle
  };

  const defaultHeaderStyle = {
    fontWeight: 'var(--font-weight-semibold)',
    marginBottom: 'var(--spacing-sm)',
    paddingBottom: 'var(--spacing-sm)',
    borderBottom: '2px solid var(--color-border)',
    fontSize: 'var(--font-size-sm)',
    color: 'var(--color-text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--spacing-xs)',
    ...headerStyle
  };

  const defaultBodyStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-sm)',
    flex: 1,
    ...bodyStyle
  };

  // Render a field based on its type
  const renderField = (field) => {
    const value = fieldValues[field.key] ?? field.defaultValue ?? '';

    if (field.type === 'select') {
      return (
        <label key={field.key} className="base-node-field">
          <span className="base-node-field-label">{field.label}</span>
          <select
            className="select"
            value={value}
            onChange={(e) => handleFieldChange(field.key, e.target.value)}
          >
            {field.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label || option.value}
              </option>
            ))}
          </select>
        </label>
      );
    }

    if (field.type === 'text' || field.type === 'input') {
      return (
        <label key={field.key} className="base-node-field">
          <span className="base-node-field-label">{field.label}</span>
          <input
            type="text"
            className="input"
            value={value}
            onChange={(e) => handleFieldChange(field.key, e.target.value)}
            placeholder={field.placeholder}
          />
        </label>
      );
    }

    if (field.type === 'textarea') {
      return (
        <label key={field.key} className="base-node-field">
          <span className="base-node-field-label">{field.label}</span>
          <textarea
            className="textarea"
            value={value}
            onChange={(e) => handleFieldChange(field.key, e.target.value)}
            placeholder={field.placeholder}
            rows={field.rows || 3}
          />
        </label>
      );
    }

    return null;
  };

  return (
    <div style={defaultContainerStyle}>
      {/* Render target handles (inputs) */}
      {handles
        .filter(handle => handle.type === 'target')
        .map((handle, index) => (
          <Handle
            key={`target-${handle.id || index}`}
            type="target"
            position={handle.position || Position.Left}
            id={handle.id || `${id}-input-${index}`}
            style={handle.style || {}}
          />
        ))}

      {/* Header */}
      <div style={defaultHeaderStyle}>
        <span>{title}</span>
      </div>

      {/* Body */}
      <div style={defaultBodyStyle}>
        {fields.length > 0 && fields.map(field => renderField(field))}
        {children}
      </div>

      {/* Render source handles (outputs) */}
      {handles
        .filter(handle => handle.type === 'source')
        .map((handle, index) => (
          <Handle
            key={`source-${handle.id || index}`}
            type="source"
            position={handle.position || Position.Right}
            id={handle.id || `${id}-output-${index}`}
            style={handle.style || {}}
          />
        ))}
    </div>
  );
};

