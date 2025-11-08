// mergeNode.js
// Demonstrates BaseNode with multiple inputs and single output

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input1`,
          style: { top: '25%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input2`,
          style: { top: '50%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input3`,
          style: { top: '75%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-output`
        }
      ]}
      fields={[
        {
          key: 'mergeStrategy',
          type: 'select',
          label: 'Merge Strategy',
          defaultValue: 'concat',
          options: [
            { value: 'concat', label: 'Concatenate' },
            { value: 'join', label: 'Join with Separator' },
            { value: 'array', label: 'Create Array' },
            { value: 'object', label: 'Create Object' }
          ]
        },
        {
          key: 'separator',
          type: 'text',
          label: 'Separator',
          defaultValue: ', ',
          placeholder: 'Separator for join'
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
        Combines multiple inputs
      </div>
    </BaseNode>
  );
}

