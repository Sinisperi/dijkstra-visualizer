import {useRef, useState} from 'react'
import type { Node, Edge } from '../types/graph'
import type {Vector2} from '../types/math'
import { Route } from './Route'
import { clampNum } from '../engine/math'

interface CanvasProps {
	nodes: Node[],
	edges: Edge[]
	editMode: "connect" | "place" | "move" | "none"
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
		height = 1080 / 2
	}
) => {

	const [localMousePos, setLocalMousePos] = useState({x: 0, y: 0})
	const [isPointerDown, setIsPointerDown] = useState(false)
	const canvasRef = useRef<SVGSVGElement | null>(null)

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
		if(isPointerDown) {
			setLocalMousePos(toCanvasCoords({x: e.clientX, y: e.clientY}))
		}
	}

	const handlePointerDown = (_: React.PointerEvent<SVGSVGElement>) => {
		console.log("down")
		setIsPointerDown(true)
	}

	const handlePointerUp = (_: React.PointerEvent<SVGSVGElement>) => {
		console.log("upd")
		setIsPointerDown(false)
	}

	return (
		<>
			<svg 
				ref={canvasRef}
				onPointerMove={handlePointerMove}
				viewBox={`0 0 ${width} ${height}`}
				className={`w-[${width}px] h-[${height}px]`}
				onPointerUp={handlePointerUp}
				onPointerDown={handlePointerDown}
			>
				<SvgDefs/>
				<rect width={width} height={height} fill="url(#grid-pattern)" />
				<Route from={localMousePos} to={{x: width, y: height}}/>
			</svg>
		</>
	)
	
}
