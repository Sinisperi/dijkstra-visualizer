import {useState} from "react";
import { Canvas } from "./components/Canvas"
import type {GraphEdge, GraphNode} from "./types/graph"
import type {Vector2} from "./types/math";
const edges: GraphEdge[] = [
  { id: 'r1', from: 'berlin', to: 'prague', weight: 280 },
  { id: 'r2', from: 'berlin', to: 'munich', weight: 500 },
  { id: 'r3', from: 'prague', to: 'vienna', weight: 250 },
  { id: 'r4', from: 'munich', to: 'vienna', weight: 360 },
  { id: 'r5', from: 'munich', to: 'zurich', weight: 270 },
  { id: 'r6', from: 'berlin', to: 'vienna', weight: 950 },
]
const nodes: GraphNode[] = [
  { id: 'berlin', name: 'Berlin', position: {x: 160, y: 150} },
  { id: 'prague', name: 'Prague', position: {x: 370, y: 120} },
  { id: 'vienna', name: 'Vienna', position: {x: 420, y: 290} },
  { id: 'munich', name: 'Munich', position: {x: 230, y: 340} },
  { id: 'zurich', name: 'Zurich', position: {x: 130, y: 420} },
];
export const App = () => {
	const [graphNodes, setGraphNodes] = useState(nodes)
	const [graphEdges, setGraphEdges] = useState(edges)

	const handleNodeDrag = (nodeId: string, pos: Vector2) => {
		setGraphNodes(prev => prev.map(n => {
			if(n.id === nodeId) return {...n, position: pos }
			return n
		}))
	}
	return <div><Canvas editMode="none" nodes={graphNodes} edges={graphEdges} onNodeDrag={handleNodeDrag}/></div>
}
