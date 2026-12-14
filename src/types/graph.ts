import type {Vector2} from "./math";

export interface Graph {
	[nodeId: string] : GraphEdge[]
}

export interface GraphNode {
	name: string;
	id: string;
	position: Vector2;
	type?: "city" | "intersection";
}

export interface GraphEdge {
	id: string;
	from: string;
	to: string;
	weight: number;
	oneDirection?: boolean;
}
