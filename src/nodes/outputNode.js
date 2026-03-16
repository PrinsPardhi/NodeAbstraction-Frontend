import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function OutputNode({ id, data }) {
  const [name, setName] = useState(data?.outputName || 'output_1');
  const [type, setType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      typeTag="SINK"
      icon="⬇"
      accentClass="node-accent-output"
      inputs={[{ id: 'value', label: 'value' }]}
      outputs={[]}
    >
      <NodeField label="Name">
        <input
          className="vs-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="output_name"
        />
      </NodeField>
      <NodeField label="Type">
        <select
          className="vs-select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          {['Text', 'File', 'Image', 'Number', 'Boolean'].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </NodeField>
    </BaseNode>
  );
}
