// transformNode.js
// Demonstrates BaseNode with textarea field and transformation logic

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      containerStyle={{ width: 250, minHeight: 120 }}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input`
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-output`
        }
      ]}
      fields={[
        {
          key: 'transformType',
          type: 'select',
          label: 'Transform Type',
          defaultValue: 'uppercase',
          options: [
            { value: 'uppercase', label: 'Uppercase' },
            { value: 'lowercase', label: 'Lowercase' },
            { value: 'reverse', label: 'Reverse' },
            { value: 'custom', label: 'Custom Function' }
          ]
        },
        {
          key: 'customFunction',
          type: 'textarea',
          label: 'Custom Function',
          defaultValue: '(x) => x',
          placeholder: 'Enter JavaScript function: (x) => ...',
          rows: 3
        }
      ]}
    >
      <div style={{ 
        fontSize: 'var(--font-size-xs)', 
        color: 'var(--color-text-tertiary)',
        fontStyle: 'italic',
        padding: 'var(--spacing-xs)',
        backgroundColor: 'var(--color-bg-tertiary)',
        borderRadius: 'var(--radius-sm)',
        marginTop: 'var(--spacing-xs)'
      }}>
        Applies transformation to input
      </div>
    </BaseNode>
  );
}

