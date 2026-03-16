import React, { useCallback, useRef, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import './styles.css';

import { useStore } from './store';
import { submitPipeline } from './submit';
import { ResultModal } from './components/ResultModal';

import { InputNode }  from './nodes/inputNode';
import { OutputNode } from './nodes/outputNode';
import { LLMNode }    from './nodes/llmNode';
import { TextNode }   from './nodes/textNode';
import { FilterNode, MergeNode, APINode, MathNode, DelayNode } from './nodes/customNodes';

// Register all node types
const nodeTypes = {
  input:  InputNode,
  output: OutputNode,
  llm:    LLMNode,
  text:   TextNode,
  filter: FilterNode,
  merge:  MergeNode,
  api:    APINode,
  math:   MathNode,
  delay:  DelayNode,
};

const PALETTE = [
  { type: 'input',  label: '⬆ Input' },
  { type: 'output', label: '⬇ Output' },
  { type: 'llm',    label: '✦ LLM' },
  { type: 'text',   label: '✎ Text' },
  { type: 'filter', label: '⌖ Filter' },
  { type: 'merge',  label: '⌥ Merge' },
  { type: 'api',    label: '⇄ API' },
  { type: 'math',   label: '∑ Math' },
  { type: 'delay',  label: '⏱ Delay' },
];

export default function App() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode } = useStore();
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Drag from palette
  const onDragStart = useCallback((e, nodeType) => {
    e.dataTransfer.setData('application/reactflow', nodeType);
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('application/reactflow');
      if (!type || !reactFlowInstance) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.screenToFlowPosition({
        x: e.clientX - bounds.left,
        y: e.clientY - bounds.top,
      });
      addNode(type, position);
    },
    [reactFlowInstance, addNode]
  );

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  // Submit pipeline
  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await submitPipeline(nodes, edges);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* TOOLBAR */}
      <div className="vs-toolbar">
        <span className="vs-logo">VectorShift <span>/ pipeline</span></span>

        {PALETTE.map((item) => (
          <div
            key={item.type}
            className="drag-node-btn"
            draggable
            onDragStart={(e) => onDragStart(e, item.type)}
          >
            {item.label}
          </div>
        ))}

        <div className="vs-toolbar-spacer" />

        {error && (
          <span style={{ fontSize: 11, color: 'var(--accent2)', fontFamily: 'var(--font-mono)' }}>
            {error}
          </span>
        )}

        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Parsing…' : 'Submit Pipeline'}
        </button>
      </div>

      {/* CANVAS */}
      <div
        className="vs-canvas"
        ref={reactFlowWrapper}
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          fitView
          deleteKeyCode="Backspace"
          snapToGrid
          snapGrid={[10, 10]}
          defaultEdgeOptions={{ type: 'smoothstep', animated: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="#2a2a3d"
          />
          <Controls />
          <MiniMap
            nodeColor={(n) => {
              const map = {
                input: '#00ff88', output: '#ff3e6c', llm: '#7c6aff',
                text: '#ffb830', filter: '#00c8ff', merge: '#ff6b2b',
                api: '#40e0d0', math: '#ffd600', delay: '#ff4081',
              };
              return map[n.type] || '#444';
            }}
            maskColor="rgba(10,10,15,0.85)"
          />
        </ReactFlow>

        {/* Drop hint when canvas is empty */}
        {nodes.length === 0 && (
          <div className="vs-drop-hint" style={{ pointerEvents: 'none' }}>
            <div className="vs-drop-hint-icon">⬡</div>
            <div className="vs-drop-hint-text">Drag nodes onto canvas</div>
          </div>
        )}
      </div>

      {/* RESULT MODAL */}
      {result && <ResultModal result={result} onClose={() => setResult(null)} />}
    </div>
  );
}
