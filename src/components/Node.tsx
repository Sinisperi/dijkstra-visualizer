import { useGraphStore } from "../store";
import type { Vector2 } from "../types/math";
import { useState } from 'react'
interface NodeProps {
	position: Vector2,
	label: string,
	id: string,
	onDragBegin?: (nodeId: string) => void;
	onDragEnd?: () => void;
	onAdd?: () => void
	edit?: boolean
}
export const Node: React.FC<NodeProps> = ({ 
	position, label, id, onDragBegin, onDragEnd, onAdd, edit = false
}) => {

	const { addNode, nodes } = useGraphStore(state => state)

	const [isInEditMode, setIsInEditMode] = useState(edit)
	const [nodeName, setNodeName] = useState("")

	const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
		if(!isInEditMode) {
			console.log("BEGGINGING DRUGGGG");
			(e.currentTarget as Element).setPointerCapture?.(e.pointerId);
			e.stopPropagation()
			onDragBegin(id)
		}
	}


	const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
		e.stopPropagation()
		if(!isInEditMode) {
			onDragEnd()
		}
	}

	const handleNameCommit = () => {
		setIsInEditMode(false)
		addNode({name: nodeName, position, id})
		onAdd()
		console.log(nodes)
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
				{isInEditMode ? (
				<foreignObject x={-45} y={-15} width={150} height={100}>
					<input
					autoFocus
					onKeyDown={(e) => e.key === "Enter" && handleNameCommit()}
					onChange={(e)=> setNodeName(e.target.value)}
					value={nodeName}
					name="name"
					className="w-3/5 rounded border border-slate-400 bg-slate-900 text-center text-xs py-0.5 px-0.5 font-semibold text-white outline-none"
					placeholder="city name"/>
				</foreignObject>) : null
				}
		</g>
	)

}
