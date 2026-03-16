import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function InputNode({ id, data }) {
  const [name, setName] = useState(data?.inputName || 'input_1');
  const [type, setType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      typeTag="SRC"
      icon="⬆"
      accentClass="node-accent-input"
      inputs={[]}
      outputs={[{ id: 'value', label: 'value' }]}
    >
      <NodeField label="Name">
        <input
          className="vs-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="variable_name"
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
