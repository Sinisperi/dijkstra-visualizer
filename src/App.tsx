import { useState } from "react";
import { useGraphStore } from "./store";
import { Canvas } from "./components/Canvas"
import type { EditMode } from "./types"

export const App = () => {
	const { setEditMode } = useGraphStore(state => state)
	const [startId, setStartId] = useState("")
	const [endId, setEndId] = useState("")


	const handleModeChange = (e: React.MouseEvent<HTMLButtonElement>) => {
		setEditMode(e.currentTarget.name as EditMode)
	}

	return (
		<div className="w-full flex flex-col">
			<section className="flex gap-3 justify-center">
				<button>Select Start/End</button>
				<button>Run</button>
			</section>
			<section className=" flex">
				<Canvas 
					startId={startId}
					endId={endId}
				/>
				<section className="flex w-1/12 flex-col gap-3 p-2">
					<h3 className="">Tools</h3>
					<ul className="border-b-2 border-slate-300 flex flex-col items-center w-full gap-1 pb-4">
						<button name="place" onClick={handleModeChange} className="bg-green-300 p-2 w-full cursor-pointer active:scale-97 hover:bg-green-200">Place Node</button>
						<button name="edges"onClick={handleModeChange} className="bg-blue-300 p-2 w-full cursor-pointer active:scale-97 hover:bg-blue-200">Draw Edges</button>
						<button name="move" onClick={handleModeChange} className="bg-yellow-300 p-2 w-full cursor-pointer active:scale-97 hover:bg-yellow-200">Move</button>
						<button name="none" onClick={handleModeChange} className="bg-gray-300 p-2 w-full cursor-pointer active:scale-97 hover:bg-gray-200">Pointer</button>
						<button name="erase" onClick={handleModeChange} className="bg-red-300 p-2 w-full cursor-pointer active:scale-97 hover:bg-red-200">Eraser</button>
					</ul>
				</section>
			</section>
		</div>
   )
}
