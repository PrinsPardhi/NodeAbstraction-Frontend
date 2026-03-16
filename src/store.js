import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges } from 'reactflow';

let nodeIdCounter = 1;
export const generateId = (type) => `${type}-${nodeIdCounter++}`;

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],

  onNodesChange: (changes) =>
    set({ nodes: applyNodeChanges(changes, get().nodes) }),

  onEdgesChange: (changes) =>
    set({ edges: applyEdgeChanges(changes, get().edges) }),

  onConnect: (connection) =>
    set({ edges: addEdge({ ...connection, type: 'smoothstep', animated: true }, get().edges) }),

  addNode: (type, position) => {
    const id = generateId(type);
    const node = { id, type, position, data: {} };
    set({ nodes: [...get().nodes, node] });
  },
}));
