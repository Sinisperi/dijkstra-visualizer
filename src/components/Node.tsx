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
	create?: boolean
	onConnect?: (nodeId: string, position: Vector2) => void;
}
export const Node: React.FC<NodeProps> = ({ 
	position, label, id, onDragBegin, onDragEnd, onAdd, onConnect, create = false
}) => {

	const { addNode, setEditMode, editMode, editNode } = useGraphStore(state => state)
	const [isInEditMode, setIsInEditMode] = useState(false)
	const [nodeName, setNodeName] = useState(label)

	const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
		if(create || isInEditMode) return
		if(editMode === "edges") {
			onConnect(id, position)
		}
		if(editMode !== "move") return
		(e.currentTarget as Element).setPointerCapture?.(e.pointerId);
		e.stopPropagation()
		onDragBegin(id)
	}

	const handleDoubleClick = (e: React.PointerEvent<SVGSVGElement>) => {
		if(create || isInEditMode) return
		e.stopPropagation()
		if(editMode !== "none") return
		setIsInEditMode(true)
		setEditMode("none")
	}


	const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
		if(create || isInEditMode) return
		if(editMode !== "moving") return
		e.stopPropagation()
		onDragEnd()
	}

	const handleNameCommit = () => {
		if(create) {
			addNode({name: nodeName, position, id})
			onAdd()
		} else {
			editNode(id, { name: label })
			console.log("changed name on", label)
		}
		setIsInEditMode(false)
		setEditMode("none")
	}

	return(
		<g 
			onDoubleClick={handleDoubleClick}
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
					{nodeName}
				</text>
				{isInEditMode || create ? (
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
