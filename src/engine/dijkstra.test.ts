import { describe, expect, it } from "vitest";
//import { doDijkstra } from "./dijkstra2";
import type { GraphNode, GraphEdge } from "../types/graph";
import { doDij } from "./dijkstra";

const makeCities = (...args: string[]): GraphNode[] =>
  args.map((name, ind) => ({
    id: name.toLowerCase(),
    name,
	position: {x: ind + 1 * 100, y: ind + 1 * 100} 
  }));

describe("doDij", () => {
  it("finds the shortest weighted path even when a direct edge has a higher cost", () => {
	  const cities = makeCities("A", "B", "C", "D")
	  const routes: GraphEdge[] = [
		  { id: "r1", from: "a", to: "b", weight: 10 },
		  { id: "r2", from: "b", to: "c", weight: 15 },
		  { id: "r3", from: "a", to: "c", weight: 50 },
	  ]
	  const result = doDij(cities, routes, "a", "c");
	  expect(result.path.length).toBeGreaterThan(1);
	  expect(result.path).toEqual(["a", "b", "c"])
	  expect(result.totalWeight).toEqual(25)
	  expect(result.edges).toEqual(["r1", "r2"]);
  });

  it("respects directed (one-way) routes vs undirected routes", () => {
    const cities = makeCities("A", "B", "C");
    const routes: GraphEdge[] = [
      { id: "r2", from: "a", to: "b", weight: 1 },
      { id: "r3", from: "a", to: "c", weight: 1, oneDirection: true},
      { id: "r4", from: "b", to: "c", weight: 5 },
    ];

    const forwardRoute = doDij(cities, routes, "a", "c");
    expect(forwardRoute.path[forwardRoute.path.length - 1]).toBeTruthy();
    expect(forwardRoute.totalWeight).toBe(1);
	expect(forwardRoute.edges).toEqual(["r3"])

    const reverseRoute = doDij(cities, routes, "c", "a");
    expect(reverseRoute.totalWeight).toBe(6);
    expect(reverseRoute.path).toEqual(["c", "b", "a"]);
	expect(reverseRoute.edges).toEqual(["r4", "r2"])
  });

  it("selects shortest routes if multiple routes are connecting two same nodes", () => {
    const cities = makeCities("A", "B", "C");
    const routes: GraphEdge[] = [
      { id: "r1", from: "a", to: "b", weight: 5 },
      { id: "r2", from: "a", to: "b", weight: 1 },
      { id: "r3", from: "c", to: "b", weight: 3, oneDirection: true },
      { id: "r4", from: "b", to: "c", weight: 5 },
    ];
    const result = doDij(cities, routes, "a", "c");
    expect(result.totalWeight).toBe(6);
    expect(result.path).toEqual(["a", "b", "c"]);
	expect(result.edges).toEqual(["r2", "r4"])
  })
  it("if destination is the starting node, totalWeight is 0, path is the start/destination and edges are []", () => {
    const cities = makeCities("A", "B", "C");
    const routes: GraphEdge[] = [
      { id: "r1", from: "a", to: "b", weight: 5 },
      { id: "r2", from: "a", to: "b", weight: 1 },
      { id: "r3", from: "c", to: "b", weight: 3, oneDirection: true },
    ];
    const result = doDij(cities, routes, "a", "a");
    expect(result.path).toEqual(["a"]);
	expect(result.edges).toEqual([])
	expect(result.totalWeight).toEqual(0)
  })
  it("returns empty stuff if destination is unreachable", () => {
    const cities = makeCities("A", "B", "C");
    const routes: GraphEdge[] = [
      { id: "r1", from: "a", to: "b", weight: 5 },
      { id: "r2", from: "a", to: "b", weight: 1 },
      { id: "r3", from: "c", to: "b", weight: 3, oneDirection: true },
    ];
    const result = doDij(cities, routes, "a", "c");
    expect(result.path).toEqual([]);
	expect(result.edges).toEqual([])
	expect(result.totalWeight).toEqual(Infinity)
  })

  it("records the frames with all the information", () => {
	  const cities = makeCities("A", "B", "C");
	  const routes: GraphEdge[] = [
		  { id: "r1", from: "a", to: "b", weight: 2 },
		  { id: "r2", from: "b", to: "c", weight: 3 },
	  ];

	  const { frames } = doDij(cities, routes, "a", "c");

	  expect(frames[0].info).toBe("Initialized successfully");
	  expect(frames[0].distances.a).toBe(0);
	  expect(frames[0].distances.b).toBe(Infinity);

	  const finalizedAFrame = frames.find((f) => f.info.startsWith("Finalized A"));
	  expect(finalizedAFrame?.visitedIds).toContain("a");

	  const lastFrame = frames.at(-1);
	  expect(lastFrame?.distances.c).toBe(5);
  })
})

