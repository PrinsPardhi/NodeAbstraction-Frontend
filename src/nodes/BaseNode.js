// BaseNode.js — Core node abstraction for VectorShift
// All node types compose from this single component.
import React from 'react';
import { Handle, Position } from 'reactflow';

/**
 * BaseNode — Universal node abstraction
 *
 * @param {object} props
 * @param {string}   props.id            — node id from ReactFlow
 * @param {string}   props.title         — displayed node title
 * @param {string}   props.typeTag       — short uppercase tag (e.g. "LLM")
 * @param {string}   props.icon          — emoji / text icon
 * @param {string}   props.accentClass   — CSS class e.g. "node-accent-llm"
 * @param {Array}    props.inputs        — [{ id, label, position? }]
 * @param {Array}    props.outputs       — [{ id, label, position? }]
 * @param {React.ReactNode} props.children — field content rendered in body
 * @param {number}   props.minWidth      — optional override for width
 */
export function BaseNode({
  id,
  title,
  typeTag,
  icon,
  accentClass = '',
  inputs = [],
  outputs = [],
  children,
  minWidth,
  extraHandles = [],   // additional handles with full control
}) {
  const style = minWidth ? { minWidth } : undefined;

  return (
    <div className={`vs-node ${accentClass}`} style={style}>
      {/* INPUT HANDLES — left side */}
      {inputs.map((inp, i) => {
        const top = inputs.length === 1
          ? '50%'
          : `${((i + 1) / (inputs.length + 1)) * 100}%`;
        return (
          <React.Fragment key={inp.id}>
            <Handle
              type="target"
              position={inp.position || Position.Left}
              id={`${id}-${inp.id}`}
              style={{ top }}
            />
            {inp.label && (
              <span
                className="vs-handle-label left"
                style={{ top, position: 'absolute', transform: 'translateY(-50%)' }}
              >
                {inp.label}
              </span>
            )}
          </React.Fragment>
        );
      })}

      {/* OUTPUT HANDLES — right side */}
      {outputs.map((out, i) => {
        const top = outputs.length === 1
          ? '50%'
          : `${((i + 1) / (outputs.length + 1)) * 100}%`;
        return (
          <React.Fragment key={out.id}>
            <Handle
              type="source"
              position={out.position || Position.Right}
              id={`${id}-${out.id}`}
              style={{ top }}
            />
            {out.label && (
              <span
                className="vs-handle-label right"
                style={{ top, position: 'absolute', transform: 'translateY(-50%)' }}
              >
                {out.label}
              </span>
            )}
          </React.Fragment>
        );
      })}

      {/* EXTRA HANDLES — full-control pass-through */}
      {extraHandles.map((h) => (
        <Handle
          key={h.id}
          type={h.type}
          position={h.position}
          id={h.id}
          style={h.style}
        />
      ))}

      {/* HEADER */}
      <div className="vs-node-header">
        <div className="vs-node-icon">{icon}</div>
        <span className="vs-node-title">{title}</span>
        {typeTag && <span className="vs-node-type-tag">{typeTag}</span>}
      </div>

      {/* BODY */}
      <div className="vs-node-body">{children}</div>
    </div>
  );
}

/** Convenience: labelled text input field */
export function NodeField({ label, children }) {
  return (
    <div className="vs-field">
      {label && <span className="vs-label">{label}</span>}
      {children}
    </div>
  );
}
