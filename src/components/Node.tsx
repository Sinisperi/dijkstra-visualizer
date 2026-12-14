import type { Vector2 } from "../types/math";
interface NodeProps {
	position: Vector2,
	label: string,
	id: string,
	onDragBegin: (nodeId: string) => void;
	onDragEnd: () => void;
}
export const Node: React.FC<NodeProps> = ({ 
	position, label, id, onDragBegin, onDragEnd
}) => {

	const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
		(e.currentTarget as Element).setPointerCapture?.(e.pointerId);
		e.stopPropagation()
		onDragBegin(id)
	}


	const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
		e.stopPropagation()
		onDragEnd()
	}

	return(
		<g 
			onPointerDown={handlePointerDown} 
			onPointerUp={handlePointerUp}
			transform={`translate(${position.x}, ${position.y})`}
		>
			<circle r="25" fill="#1e293b" strokeWidth="2.5"/>
			<text
				textAnchor="middle"
				dominantBaseline="central"
				fontSize="12"
				fill="#ffffff"
			>
				{label}
			</text>
		</g>
	)

}
