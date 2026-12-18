import type { Graph, GraphNode, GraphEdge } from "../types/graph"

export interface Frame {
	info: string,
	currentNode: string | null,
	checkingNode: string | null,
	distances: Record<string, number>,
	previous: Record<string, string | null>,
	visitedIds: string[],
	// list of reachable unvisited node ids that can be picked next
	frontierIds: string[]
}

export interface DijResult {
	path: string[],
	totalWeight: number,
	edges: string[],
	frames: Frame[]
}

const makeGraph = (cities: GraphNode[], routes: GraphEdge[]) : Graph => {
	const result: Graph = {}
	for(const city of cities) {
		result[city.id] = []
	}

	for(const route of routes) {
		result[route.from] ??= []
		result[route.from].push(route)
		if(!route.oneDirection) {
			result[route.to] ??= []
			result[route.to].push({
				id: route.id,
				from: route.to,
				to: route.from,
				weight: route.weight,
			})
		}
	}

	return result
}


export const doDij = (nodes: GraphNode[], edges: GraphEdge[], startId: string, endId: string) : DijResult => {
	
	// weight from startId to each node
	const weightsFromTarget: Record<string, number> = {}

	// previous node Id on the best path to each node
	const previous: Record<string, string | null> = {}
	// nodes with shortest distance already found
	const visited = new Set<string>()

	const graph = makeGraph(nodes, edges)

	// lookup thing to get names ( for animation frames only )
	const nodeMap = new Map<string, GraphNode>(nodes.map(n => [n.id, n]))

	const frames: Frame[] = []


	const pushFrame = (
		info: string,
		currentNode: string | null,
		checkingNode: string | null = null,
	): void => {
			const frontierIds = Object.keys(weightsFromTarget).filter(
				(id) => !visited.has(id) && Number.isFinite(weightsFromTarget[id])
			)
			frames.push({
				info,
				currentNode,
				checkingNode,
				distances: {... weightsFromTarget},
				previous: {...previous},
				visitedIds: Array.from(visited),
				frontierIds
			})
		}



	for(const node in graph) {
		weightsFromTarget[node] = Infinity
		previous[node] = null
	}


	
	const allNodeIds = new Set<string>([...nodes.map(n => n.id), ...Object.keys(graph)])
	for(const nodeId of allNodeIds) {
		weightsFromTarget[nodeId] = Infinity
		previous[nodeId] = null
	}

	if(!allNodeIds.has(startId) || !allNodeIds.has(endId)) {
		pushFrame("Start or end does not exist", null)
		return { path: [], edges: [], totalWeight: Infinity, frames }
	}

	weightsFromTarget[startId] = 0

	pushFrame("Initialized successfully", startId)


	while(true) {
		let currentNode: string | null = null
		let bestWeight = Infinity

		for(const nodeId of allNodeIds) {
			if(visited.has(nodeId)) continue;
			const w = weightsFromTarget[nodeId] ?? Infinity
			if(w < bestWeight) {
				bestWeight = w
				currentNode = nodeId
			}

		}

		if(currentNode === null || !Number.isFinite(bestWeight)) break;
		visited.add(currentNode)
		const currentName = nodeMap.get(currentNode)?.name ?? currentNode
		pushFrame(`Finalized ${currentName} with weight of ${bestWeight}`, currentNode)
		if(currentNode === endId) break;

		for(const edge of graph[currentNode] ?? []) {
			if(visited.has(edge.to)) continue;
			const targetName = nodeMap.get(edge.to)?.name ?? edge.to
			const newWeight = bestWeight + edge.weight

			pushFrame(`Checking ${currentName} -> ${targetName} with weight ${newWeight}`,
					  currentNode, 
					  edge.to
			)

			if(newWeight < (weightsFromTarget[edge.to] ?? Infinity)) {
				weightsFromTarget[edge.to] = newWeight
				previous[edge.to] = currentNode
				pushFrame( 
					`Updated ${targetName} weight to ${newWeight} through %{currentName}`,
					currentNode,
					edge.to
				)
			} else {
				pushFrame( 
					`Kept ${targetName} weight at ${weightsFromTarget[edge.to]}`,
					currentNode,
					edge.to
				)
			}

		}

	}

	if(!Number.isFinite(weightsFromTarget[endId])) {
		const endName = nodeMap.get(endId)?.name ?? endId
		pushFrame("No way to get to" + endName, null)
		return { path: [], edges: [], totalWeight: Infinity, frames: [] }
	}


	const path: string[] = []
	let curr: string | null = endId

	while(curr !== null) {
		path.unshift(curr)
		curr = previous[curr] ?? null
	}

	const resultEdges: string[] = []

	for(let i = 0; i < path.length - 1; i++) {
		const curr = path[i]
		const next = path[i + 1]
		let minEdge: GraphEdge = null
		for(const e of edges) {
			const fwd = curr === e.from && next === e.to
			const bwd = !e.oneDirection && curr === e.to && next === e.from
			if (fwd || bwd) {
				if (!minEdge || e.weight < minEdge.weight) {
					minEdge = e
				}
			}
		}
		if(minEdge){
			resultEdges.push(minEdge.id)
		}

	}

	pushFrame(`Shortest path found with weight of ${weightsFromTarget[endId]}`, endId)
	
	return { path , edges: resultEdges, totalWeight: weightsFromTarget[endId], frames }
}
