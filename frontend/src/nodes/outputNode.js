// outputNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-value`
        }
      ]}
      fields={[
        {
          key: 'outputName',
          type: 'text',
          label: 'Name',
          defaultValue: id.replace('customOutput-', 'output_')
        },
        {
          key: 'outputType',
          type: 'select',
          label: 'Type',
          defaultValue: 'Text',
          options: [
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'Image' }
          ]
        }
      ]}
    />
  );
}
