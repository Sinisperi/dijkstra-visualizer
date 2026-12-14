import {useEffect, useRef, useState} from 'react'
import type { GraphNode, GraphEdge } from '../types/graph'
import type {Vector2} from '../types/math'
import { Route, Node } from './'

import { clampNum } from '../engine/math'

interface CanvasProps {
	nodes: GraphNode[],
	edges: GraphEdge[]
	editMode: "route" | "place" | "move" | "delete" | "none"
	onNodeDrag: (nodeId: string, pos: Vector2) => void
	startId?: string,
	endId?: string,
	width?: number,
	height?: number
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
		nodes, 
		edges, 
		startId, 
		endId, 
		editMode = "none",
		width = 1920 / 2, 
		height = 1080 / 2,
		onNodeDrag
	}
) => {

	const [localMousePos, setLocalMousePos] = useState<Vector2>({x: 0, y: 0})
	const [dragNodeId, setDragNodeId] = useState("")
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
	}


	const handlePointerDown = (_: React.PointerEvent<SVGSVGElement>) => {
	}

	const handlePointerUp = (_: React.PointerEvent<SVGSVGElement>) => {
		setDragNodeId("")
	}

	const handleNodeDragBegin = (nodeId: string) => {
		setDragNodeId(nodeId)
	}

	const handleNodeDragEnd = () => {
		setDragNodeId("")
	}

	useEffect(() => {
		if(dragNodeId) {
			onNodeDrag(dragNodeId, localMousePos)
		}
	}, [localMousePos, dragNodeId])

	return (
		<>
			<svg 
				ref={canvasRef}
				onPointerMove={handlePointerMove}
				viewBox={`0 0 ${width} ${height}`}
				className={`w-[${width}px] h-[${height}px] select-none`}
				onPointerUp={handlePointerUp}
				onPointerDown={handlePointerDown}
			>
				<SvgDefs/>
				<rect width={width} height={height} fill="url(#grid-pattern)" />
				{edges.map(r => {
					return <Route key={r.id} from={nodeMap.get(r.from).position} to={nodeMap.get(r.to).position}/>
				})}
				
				{nodes.map(n => {
					return <Node 
						key={n.id}
						id={n.id}
						position={n.position} 
						onDragBegin={handleNodeDragBegin}
						onDragEnd={handleNodeDragEnd}
						label={n.name}
					/>
				})}
			</svg>
		</>
	)
	
}
