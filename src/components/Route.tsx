import type { Vector2 } from "../types/math";
import { getDistance } from "../engine/math";
import {useEffect} from "react";

interface RouteProps {
	from: Vector2,
	to: Vector2
}
export const Route: React.FC<RouteProps> = ({ from, to }) => {
	return (
		<line
			x1={from.x}
			y1={from.y}
			x2={to.x}
			y2={to.y}
			stroke="#000000"
			strokeWidth="3"
		/>
	)
}
