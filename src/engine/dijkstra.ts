import type { Graph, Node, Edge } from '../types/graph'

const makeGraph = (cities: Node[], routes: Edge[]) : Graph => {
	const result = {}
	for(const city of cities) {
		result[city.id] = []
	}

	for(const route of routes) {
		result[route.from].push(route)
		if(!route.oneDirection) {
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


export const doDij = (cities: Node[], routes: Edge[], startId: string, endId: string) : { path: string[], totalWeight: number, edges: string[] } => {
	
	const nodes = []
	const weightsFromTarget: Record<string, number> = {}
	const toVisit: string[] = [startId]

	const previous: { [city: string]: string | null } = {}

	const graph = makeGraph(cities, routes)

	for(const city in graph) {
		weightsFromTarget[city] = Infinity
		previous[city] = null
	}

	weightsFromTarget[startId] = 0

	let currentCity = startId
	while(toVisit.length) {
		const cityToTest = toVisit.shift()
		currentCity = cityToTest


		for(const route of graph[currentCity] ?? []) {
			const newWeight = weightsFromTarget[currentCity] + route.weight

			if(newWeight < weightsFromTarget[route.to]) {
				weightsFromTarget[route.to] = newWeight
				previous[route.to] = currentCity
				toVisit.push(route.to)
			}
		}
	}


	let nextCity = endId
	if(!Number.isFinite(weightsFromTarget[endId]))

		return { path: [], edges: [], totalWeight: Infinity }

	for(const _ in previous) {
		if(!previous[nextCity]) continue;
		nodes.unshift(nextCity)
		nextCity = previous[nextCity]
	}
	nodes.unshift(nextCity)

	const edges: string[] = []

	for(let i = 0; i < nodes.length - 1; i++) {
		const curr = nodes[i]
		const next = nodes[i + 1]
		let minRoute: Edge = null
		for(const r of routes) {
			const fwd = curr === r.from && next === r.to
			const bwd = !r.oneDirection && curr === r.to && next === r.from
			if (fwd || bwd) {
				if (!minRoute || r.weight < minRoute.weight) {
					minRoute = r
				}
			}
		}
		if(minRoute){
			edges.push(minRoute.id)
		}

	}
	
	return { path: nodes, edges: edges, totalWeight: weightsFromTarget[endId] }
}
