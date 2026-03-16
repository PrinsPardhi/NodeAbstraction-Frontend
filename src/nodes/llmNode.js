import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export function LLMNode({ id, data }) {
  const [model, setModel] = useState(data?.model || 'gpt-4o');
  const [temp, setTemp] = useState(data?.temperature || '0.7');

  return (
    <BaseNode
      id={id}
      title="LLM"
      typeTag="MODEL"
      icon="✦"
      accentClass="node-accent-llm"
      inputs={[
        { id: 'system', label: 'system' },
        { id: 'prompt', label: 'prompt' },
      ]}
      outputs={[{ id: 'response', label: 'response' }]}
    >
      <NodeField label="Model">
        <select
          className="vs-select"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        >
          {['gpt-4o', 'gpt-4o-mini', 'gpt-3.5-turbo', 'claude-sonnet-4-6', 'claude-opus-4-6'].map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </NodeField>
      <NodeField label="Temperature">
        <input
          className="vs-input"
          type="number"
          min="0"
          max="2"
          step="0.1"
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
        />
      </NodeField>
    </BaseNode>
  );
}
