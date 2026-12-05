import { useState, useCallback } from 'react';
import {
  ReactFlow,
  addEdge,
  NodeChange,
  Background,
  Controls,
  MiniMap,
} from '@xyflow/react';
import '@xyflow/react/style.css';

const initialNodes = [
  { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Checkout code' } },
  { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Setup NodeJS' } },
  {
    id: 'n3',
    position: { x: 0, y: 200 },
    data: { label: 'Install Dependencies' },
  },
  {
    id: 'n4',
    position: { x: 0, y: 300 },
    data: { label: 'Build the project' },
  },
  {
    id: 'n5',
    position: { x: 0, y: 400 },
    data: { label: 'Deploy to github pages' },
  },
  {
    id: 'n6',
    position: { x: 0, y: 500 },
    data: { label: 'Post Setup NodeJS' },
  },
  {
    id: 'n7',
    position: { x: 0, y: 600 },
    data: { label: 'Post Checkout code' },
  },
  { id: 'n8', position: { x: 0, y: 700 }, data: { label: 'Complete job' } },
];
const initialEdges = [
  { id: 'n1-n2', source: 'n1', target: 'n2' },
  { id: 'n2-n3', source: 'n2', target: 'n3' },
  { id: 'n3-n4', source: 'n3', target: 'n4' },
  { id: 'n4-n5', source: 'n4', target: 'n5' },
  { id: 'n5-n6', source: 'n5', target: 'n6' },
  { id: 'n6-n7', source: 'n6', target: 'n7' },
  { id: 'n7-n8', source: 'n7', target: 'n8' },
];

export function ReactFlowComponent() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const onNodesChange = useCallback(
    (changes) => setNodes((nodesSnapshot) => changes.applyTo(nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes) => setEdges((edgesSnapshot) => changes.applyTo(edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );

  return (
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
  );
}
