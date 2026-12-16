import React, {useEffect, useRef, useState} from 'react'
import type {Vector2, GraphNode, GraphEdge, EditMode} from '../types'
import { Route, Node } from './'
import { useGraphStore } from '../store'

import { clampNum, getDistance } from '../engine/math'

interface CanvasProps {
	startId?: string,
	endId?: string,
	width?: number,
	height?: number
}

interface NewEdgeData {
	from: Vector2,
	to: Vector2
	data: {
		id: string,
		from: string,
		to: string
		weight: 0
	}
}


const SvgDefs = () => {
	return (
				<defs>
					<pattern
						id="grid-pattern"
						width="40"
						height="40"
						patternUnits="userSpaceOnUse"
					>
						<path
							d="M 40 0 L 0 0 L 0 40"
							fill="none"
							stroke="#1e293b"
							strokeWidth="1"
							strokeOpacity="0.45"
						/>
					</pattern>
				</defs>
	)
}


export const Canvas: React.FC<CanvasProps> = (
	{
		startId, 
		endId, 
		width = 1920 / 2, 
		height = 1080 / 2,
	}
) => {

	const { nodes, edges, edgeExists, editNode, editMode, setEditMode, addEdge } = useGraphStore(state => state)
	const [localMousePos, setLocalMousePos] = useState<Vector2>({x: 0, y: 0})
	const [dragNodeId, setDragNodeId] = useState("")
	const [newNodeData, setNewNodeData] = useState<GraphNode | null>(null)
	const [newEdgeData, setNewEdgeData] = useState<NewEdgeData | null>(null)
	const canvasRef = useRef<SVGSVGElement | null>(null)
	const nodeMap = new Map(nodes.map(n => [n.id, n]))

	const toCanvasCoords = (global: Vector2) : Vector2 => {
		const PADDING: number = 50;
		const ref = canvasRef.current
		if(!ref) return {x: 0, y: 0}
		const canvasRect = ref.getBoundingClientRect()
		const multX = width / canvasRect.width
		const multY = height / canvasRect.height

		const rawX = (global.x - canvasRect.left) * multX
		const rawY = (global.y - canvasRect.top) * multY

		return {
			x: clampNum(Math.round(rawX), PADDING, width - PADDING),
			y: clampNum(Math.round(rawY), PADDING, height - PADDING),
		}
	}

	const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
		setLocalMousePos(toCanvasCoords({x: e.clientX, y: e.clientY}))
		switch(editMode) {
			case("place"): {
				return
			}
		}
	}


	const handlePointerDown = (_: React.PointerEvent<SVGSVGElement>) => {
	}

	const handleClick = (_: React.PointerEvent<SVGSVGElement>) => {
		switch(editMode){
			case("place"): {
				console.log("placing", localMousePos) 
				if(!newNodeData)
					setNewNodeData({id: "node-" + crypto.randomUUID().toString(), name: "", position: localMousePos})
				return
			}
			case("move"): {
				return
			}
			case("edges"): {
				return
			}
			default: return
		}
	}

	const handleNodeConnect = (targetNodeId: string, position: Vector2) => {

		if(!newEdgeData) {
			console.log("first node ", targetNodeId)
			setNewEdgeData({from: position, to: localMousePos, data: { id: "edge-" + crypto.randomUUID().toString(), from: targetNodeId, to: "", weight: 0 }})
		} else {
			const edgeWeight = getDistance(newEdgeData.from, position)
			const newEdge: GraphEdge = {
				id: newEdgeData.data.id,
				from: newEdgeData.data.from,
				to: targetNodeId,
				weight: edgeWeight
			}
			const exists = edges.find(e => e.from === newEdge.from && e.to === newEdge.to)
			console.log("second node ", targetNodeId, newEdge)
			if(exists) {
				console.log("edge exists from", newEdge.from, "to", targetNodeId)
				console.log(edges)
				setNewEdgeData(null)
				return
			}
			addEdge(newEdge)
			setNewEdgeData(null)
			setEditMode("none")
		}
	}

	const handlePointerUp = (_: React.PointerEvent<SVGSVGElement>) => {
		setDragNodeId("")
	}

	const handleNodeDragBegin = (nodeId: string) => {
		if(editMode === "move") {
			setDragNodeId(nodeId)
			setEditMode("moving")
		}
	}

	const handleNodeDragEnd = () => {
		if(editMode === "moving") {
			setDragNodeId("")
			setEditMode("move")
		}
	}

	const handleNodeAdd = () => {
		setNewNodeData(null)
	}




	const changeCursor = (): string => {
		switch(editMode) {
			case("edges"): 
				return "cursor-crosshair"
			case("place"): 
				return "cursor-pointer"
			case("move"):
				return "cursor-grab"
			case("moving"):
				return "cursor-grabbing"
			default: 
				return "cursor-default"
		}
	}

	useEffect(() => {
		if(dragNodeId) {
			editNode(dragNodeId, {position: localMousePos})
		}
	}, [localMousePos, dragNodeId])

	return (
		<>
			<svg 
				
				ref={canvasRef}
				onClick={handleClick}
				onPointerMove={handlePointerMove}
				viewBox={`0 0 ${width} ${height}`}
				onPointerUp={handlePointerUp}
				onPointerDown={handlePointerDown}
				className={`
					w-[${width}px] h-[${height}px] select-none
					${changeCursor()}
					`}
			>
				<SvgDefs/>
				<rect width={width} height={height} fill="url(#grid-pattern)" />
				{edges.map(r => {
					return <Route 
						id={r.id} 
						key={r.id}
						from={nodeMap.get(r.from).position}
						to={nodeMap.get(r.to).position}
						/>
				})}
				
				{nodes.map(n => {
					return <Node 
						key={n.id}
						id={n.id}
						position={n.position} 
						onDragBegin={handleNodeDragBegin}
						onDragEnd={handleNodeDragEnd}
						onConnect={handleNodeConnect}
						label={n.name}
					/>
				})}
				{newNodeData && <Node 
					key={newNodeData.id} 
					id={newNodeData.id}
					label={newNodeData.name}
					position={newNodeData.position}
					create={true}
					onAdd={handleNodeAdd}
					/>
				}
				{ newEdgeData && <Route 
					id={newEdgeData.data.id} 
					key={newEdgeData.data.id}
					from={newEdgeData.from}
					to={newEdgeData.to}
					/> }
			</svg>
		</>
	)
	
}
