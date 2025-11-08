// filterNode.js
// Demonstrates BaseNode with filtering logic and conditional output

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      containerStyle={{ width: 220 }}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input`
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-passed`,
          style: { top: '30%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-filtered`,
          style: { top: '70%' }
        }
      ]}
      fields={[
        {
          key: 'filterType',
          type: 'select',
          label: 'Filter Type',
          defaultValue: 'contains',
          options: [
            { value: 'contains', label: 'Contains' },
            { value: 'startsWith', label: 'Starts With' },
            { value: 'endsWith', label: 'Ends With' },
            { value: 'regex', label: 'Regex Match' },
            { value: 'length', label: 'Length Check' }
          ]
        },
        {
          key: 'filterValue',
          type: 'text',
          label: 'Filter Value',
          defaultValue: '',
          placeholder: 'Value to filter by'
        },
        {
          key: 'invert',
          type: 'select',
          label: 'Invert Filter',
          defaultValue: 'false',
          options: [
            { value: 'false', label: 'No' },
            { value: 'true', label: 'Yes' }
          ]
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
        Filters data based on criteria
      </div>
    </BaseNode>
  );
}

