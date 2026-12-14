import type {Vector2} from "../types/math"

export const clampNum = (value: number, min: number, max: number): number => {
	return Math.max(min, Math.min(max, value))
}

export const clampVec2 = (value: Vector2, min: Vector2, max: Vector2): Vector2 => {
	return {
		x: clampNum(value.x, min.x, max.x),
		y: clampNum(value.y, min.y, max.y),
	}
}

export const getDistance = (from: Vector2, to: Vector2): number => {
	return Math.hypot(to.x - from.x, to.y - from.y);
}
