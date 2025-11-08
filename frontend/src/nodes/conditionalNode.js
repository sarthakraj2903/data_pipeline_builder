// conditionalNode.js
// Demonstrates BaseNode with multiple inputs and conditional outputs

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ConditionalNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Conditional"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input`,
          style: { top: '30%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-condition`,
          style: { top: '70%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-true`,
          style: { top: '30%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-false`,
          style: { top: '70%' }
        }
      ]}
      fields={[
        {
          key: 'operator',
          type: 'select',
          label: 'Operator',
          defaultValue: 'equals',
          options: [
            { value: 'equals', label: 'Equals' },
            { value: 'greater', label: 'Greater Than' },
            { value: 'less', label: 'Less Than' },
            { value: 'contains', label: 'Contains' }
          ]
        },
        {
          key: 'value',
          type: 'text',
          label: 'Compare Value',
          defaultValue: '',
          placeholder: 'Value to compare'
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
        Routes based on condition
      </div>
    </BaseNode>
  );
}

