// TextNode — Part 3: dynamic sizing + variable handle detection
import React, { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { NodeField } from './BaseNode';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
const MIN_W = 220;
const MIN_H = 80;
const CHAR_W = 7.5;   // approx px per char in monospace 11px
const LINE_H = 18;    // approx px per line

function extractVariables(text) {
  const vars = new Set();
  let m;
  VARIABLE_REGEX.lastIndex = 0;
  while ((m = VARIABLE_REGEX.exec(text)) !== null) {
    vars.add(m[1]);
  }
  return [...vars];
}

function computeSize(text) {
  const lines = text.split('\n');
  const longestLine = Math.max(...lines.map((l) => l.length), 0);
  const width = Math.max(MIN_W, longestLine * CHAR_W + 80);
  const height = Math.max(MIN_H, lines.length * LINE_H + 24);
  return { width, height };
}

export function TextNode({ id, data }) {
  const [text, setText] = useState(data?.text || '');
  const [variables, setVariables] = useState([]);
  const { width, height } = computeSize(text);

  useEffect(() => {
    setVariables(extractVariables(text));
  }, [text]);

  const varCount = variables.length;

  return (
    <div
      className="vs-node node-accent-text"
      style={{ width, minWidth: MIN_W, fontFamily: 'var(--font-mono)', fontSize: 11 }}
    >
      {/* Dynamic variable handles on left */}
      {variables.map((varName, i) => {
        const top = varCount === 1
          ? '50%'
          : `${((i + 1) / (varCount + 1)) * 100}%`;
        return (
          <React.Fragment key={varName}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${varName}`}
              style={{ top, background: 'var(--accent3)', border: '2px solid var(--bg)' }}
            />
            <span
              className="vs-handle-label left"
              style={{ top, position: 'absolute', transform: 'translateY(-50%)' }}
            >
              {varName}
            </span>
          </React.Fragment>
        );
      })}

      {/* Output handle on right */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: '50%', background: 'var(--accent)', border: '2px solid var(--bg)' }}
      />

      {/* Header */}
      <div className="vs-node-header">
        <div className="vs-node-icon">✎</div>
        <span className="vs-node-title">Text</span>
        <span className="vs-node-type-tag">TEXT</span>
      </div>

      {/* Body */}
      <div className="vs-node-body">
        <NodeField label="Content">
          <textarea
            className="vs-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={'Enter text...\nUse {{variable}} to create inputs.'}
            style={{ width: '100%', height, resize: 'none' }}
          />
        </NodeField>
        {variables.length > 0 && (
          <div style={{ fontSize: 9, color: 'var(--text-dim)', lineHeight: 1.6 }}>
            vars: {variables.map((v) => (
              <span key={v} style={{ color: 'var(--accent3)', marginRight: 6 }}>
                {'{{'}{v}{'}}'}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
