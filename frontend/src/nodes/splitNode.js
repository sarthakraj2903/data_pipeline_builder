// splitNode.js
// Demonstrates BaseNode with single input and multiple outputs

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const SplitNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Split"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input`
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-output1`,
          style: { top: '25%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-output2`,
          style: { top: '50%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-output3`,
          style: { top: '75%' }
        }
      ]}
      fields={[
        {
          key: 'splitMethod',
          type: 'select',
          label: 'Split Method',
          defaultValue: 'delimiter',
          options: [
            { value: 'delimiter', label: 'By Delimiter' },
            { value: 'length', label: 'By Length' },
            { value: 'regex', label: 'By Regex' },
            { value: 'chunks', label: 'Into Chunks' }
          ]
        },
        {
          key: 'delimiter',
          type: 'text',
          label: 'Delimiter',
          defaultValue: ',',
          placeholder: 'Split delimiter'
        },
        {
          key: 'chunkSize',
          type: 'text',
          label: 'Chunk Size',
          defaultValue: '100',
          placeholder: 'Size of each chunk'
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
        Splits input into multiple outputs
      </div>
    </BaseNode>
  );
}

