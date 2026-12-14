import type { Node, Edge } from '../types/graph'
import { Route } from './Route'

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

export const Canvas: React.FC<CanvasProps> = ({nodes, edges, startId, endId, editMode = "none", width = 1920 / 2, height = 1080 / 2}) => {
	return (
		<>
			<svg 
				viewBox={`0 0 ${width} ${height}`}
				className={`w-[${width}px] h-[${height}px]`}
			>
				<SvgDefs/>
				<rect width={width} height={height} fill="url(#grid-pattern)" />
				<Route from={{x: 0, y: 0}} to={{x: width, y: height}}/>
			</svg>
		</>
	)
	
}
