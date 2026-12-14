import type { Node, Edge } from '../types/graph'

interface CanvasProps {
	nodes: Node[],
	edges: Edge[]
	startId?: string,
	endId?: string,
	width?: number,
	height?: number
}

export const Canvas: React.FC<CanvasProps> = ({nodes, edges, startId, endId, width = 1920 / 2, height = 1080 / 2}) => {
	return (
		<>
			<svg 
				viewBox={`0 0 ${width} ${height}`}
				className='block w-full h-[342]'
			>
				<pattern
					id="grid-pattern"
					width="40"
					height="40"
					patternUnits="userSpaceOnUse"
				>
				<path
					d="M 40 0 L 0 0 0 40"
					fill="none"
					stroke="#1e293b"
					strokeWidth="1"
					strokeOpacity="0.45"
				/>
			  </pattern>
			  <rect width={width} height={height} fill="url(#grid-pattern)" />

			</svg>
		</>
	)
	
}
