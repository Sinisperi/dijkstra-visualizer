import { useGraphStore } from "../store";
import type { Vector2 } from "../types/math";
import { getDistance } from "../engine/math";
import { useEffect, useState } from "react";

interface RouteProps {
	from: Vector2,
	to: Vector2,
	id: string
}
export const Route: React.FC<RouteProps> = ({ from, to, id }) => {
	const { editEdge } = useGraphStore(state => state)
	const distance = Math.round(getDistance(from, to))
	useEffect(() => {
		editEdge(id, { weight: distance })
	}, [from, to, distance])
	return (
		<g>
			<line
				x1={from.x}
				y1={from.y}
				x2={to.x}
				y2={to.y}
				stroke="#000000"
				strokeWidth="3"
			/>
			<g transform={`translate(${(from.x + to.x) / 2}, ${(from.y + to.y) / 2})`}>
				<rect
					x={-18}
					y={-11}
					width={36}
					height={22}
					rx={6}
					fill="#0f172a"
				/>
				<text
					textAnchor="middle"
					dominantBaseline="central"
					fontSize="11"
					fill="#ffffff"
					fontWeight="600"
				>{distance}</text>
			</g>
		</g>
	)
}
