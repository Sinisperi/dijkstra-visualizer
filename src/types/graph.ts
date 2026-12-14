export interface Graph {
	[city: string] : Edge[]
}

export interface Node {
	name: string;
	id: string;
	x: number;
	y: number;
	type?: "city" | "intersection";
}

export interface Edge {
	id: string;
	from: string;
	to: string;
	weight: number;
	oneDirection?: boolean;
}
