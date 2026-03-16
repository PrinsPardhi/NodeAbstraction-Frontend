// customNodes.js — 5 additional nodes showcasing BaseNode abstraction
import React, { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

// ─────────────────────────────────────────────
// 1. FILTER NODE
// ─────────────────────────────────────────────
export function FilterNode({ id, data }) {
  const [condition, setCondition] = useState(data?.condition || '');
  return (
    <BaseNode
      id={id}
      title="Filter"
      typeTag="LOGIC"
      icon="⌖"
      accentClass="node-accent-filter"
      inputs={[{ id: 'list', label: 'list' }]}
      outputs={[
        { id: 'matched', label: 'matched' },
        { id: 'rejected', label: 'rejected' },
      ]}
    >
      <NodeField label="Condition">
        <input
          className="vs-input"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="item.score > 0.5"
        />
      </NodeField>
    </BaseNode>
  );
}

// ─────────────────────────────────────────────
// 2. MERGE NODE
// ─────────────────────────────────────────────
export function MergeNode({ id, data }) {
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');
  return (
    <BaseNode
      id={id}
      title="Merge"
      typeTag="COMBINE"
      icon="⌥"
      accentClass="node-accent-merge"
      inputs={[
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ]}
      outputs={[{ id: 'merged', label: 'merged' }]}
    >
      <NodeField label="Strategy">
        <select
          className="vs-select"
          value={strategy}
          onChange={(e) => setStrategy(e.target.value)}
        >
          {['concat', 'zip', 'merge-left', 'merge-right', 'union'].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </NodeField>
    </BaseNode>
  );
}

// ─────────────────────────────────────────────
// 3. API CALL NODE
// ─────────────────────────────────────────────
export function APINode({ id, data }) {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');
  return (
    <BaseNode
      id={id}
      title="API Call"
      typeTag="HTTP"
      icon="⇄"
      accentClass="node-accent-api"
      inputs={[
        { id: 'body', label: 'body' },
        { id: 'headers', label: 'headers' },
      ]}
      outputs={[
        { id: 'response', label: 'response' },
        { id: 'status', label: 'status' },
      ]}
    >
      <NodeField label="Method">
        <select
          className="vs-select"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          {['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </NodeField>
      <NodeField label="URL">
        <input
          className="vs-input"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com/..."
        />
      </NodeField>
    </BaseNode>
  );
}

// ─────────────────────────────────────────────
// 4. MATH NODE
// ─────────────────────────────────────────────
export function MathNode({ id, data }) {
  const [expr, setExpr] = useState(data?.expression || 'a + b');
  return (
    <BaseNode
      id={id}
      title="Math"
      typeTag="CALC"
      icon="∑"
      accentClass="node-accent-math"
      inputs={[
        { id: 'a', label: 'a' },
        { id: 'b', label: 'b' },
      ]}
      outputs={[{ id: 'result', label: 'result' }]}
    >
      <NodeField label="Expression">
        <input
          className="vs-input"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          placeholder="a * b / 100"
        />
      </NodeField>
    </BaseNode>
  );
}

// ─────────────────────────────────────────────
// 5. DELAY NODE
// ─────────────────────────────────────────────
export function DelayNode({ id, data }) {
  const [ms, setMs] = useState(data?.delayMs || '1000');
  return (
    <BaseNode
      id={id}
      title="Delay"
      typeTag="TIMER"
      icon="⏱"
      accentClass="node-accent-delay"
      inputs={[{ id: 'signal', label: 'signal' }]}
      outputs={[{ id: 'signal', label: 'signal' }]}
    >
      <NodeField label="Delay (ms)">
        <input
          className="vs-input"
          type="number"
          min="0"
          step="100"
          value={ms}
          onChange={(e) => setMs(e.target.value)}
          placeholder="1000"
        />
      </NodeField>
    </BaseNode>
  );
}
