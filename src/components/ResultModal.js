import React from 'react';

export function ResultModal({ result, onClose }) {
  if (!result) return null;
  const { num_nodes, num_edges, is_dag } = result;

  return (
    <div className="vs-modal-overlay" onClick={onClose}>
      <div className="vs-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Pipeline Analysis</h2>

        <div className="vs-modal-stat">
          <span className="vs-modal-stat-label">Nodes</span>
          <span className="vs-modal-stat-value">{num_nodes}</span>
        </div>

        <div className="vs-modal-stat">
          <span className="vs-modal-stat-label">Edges</span>
          <span className="vs-modal-stat-value">{num_edges}</span>
        </div>

        <div className="vs-modal-stat">
          <span className="vs-modal-stat-label">Valid DAG</span>
          <span className={`vs-modal-stat-value is-dag-${is_dag}`}>
            {is_dag ? '✓ Yes' : '✗ No'}
          </span>
        </div>

        <button className="vs-modal-close" onClick={onClose}>
          Dismiss
        </button>
      </div>
    </div>
  );
}
