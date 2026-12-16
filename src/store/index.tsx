import { create } from 'zustand';
import type { GraphNode, GraphEdge, EditMode, Vector2 } from '../types';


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

interface NodeEditData {
	id?: string,
	name?: string,
	position?: Vector2
}

interface EdgeEditData {
	id?: string,
	from?: string,
	to?: string,
	weight?: number
}

interface GraphStore {
	nodes: GraphNode[],
	edges: GraphEdge[],
	editMode: EditMode


	setNodes: (nodes: GraphNode[]) => void;
	setEdges: (edges: GraphEdge[]) => void;
	setEditMode: (mode: EditMode) => void;

	addNode: (nodeData: GraphNode) => void;
	editNode: (nodeId: string, editData: NodeEditData) => void;
	addEdge: (edgeData: GraphEdge) => void;
	editEdge: (routeId: string, editData: EdgeEditData) => void;

}



export const useGraphStore = create<GraphStore>()((set) => ({
	nodes: nodes,
	edges: edges,
	editMode: "none" as EditMode,


	setNodes: (nodes) => set({ nodes }),
	setEdges: (edges) => set({ edges }),
	setEditMode: (mode) => set({editMode: mode}),

	addNode: (nodeData) => set(state => ({...state, nodes: [ ...state.nodes, nodeData]})),
	editNode: (nodeId, editData) => set(state => ({
		nodes: state.nodes.map(n => n.id === nodeId ? {...n, ...editData } : n)
	})),

	addEdge: (edgeData) => set(state => {
		const exists = state.edges.find(e => e.from === edgeData.to && e.to === edgeData.to)
		if(exists)
			console.log("edge exists in state ", exists)
		return exists ? state : { ...state, edges: [...state.edges, edgeData] }}),

	editEdge: (edgeId, editData) => set(state => ({
		edges: state.edges.map(e => e.id === edgeId ? {...e, ...editData} : e)
	})),



}))
