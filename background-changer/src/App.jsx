import { useState } from "react";
import "./App.css";

export default function App() {
  const [color, setcolor] = useState("white");

  return (
    <div style={{ background: color }} className="w-full h-screen">
      <div className="flex flex-wrap justify-center  inset-x-0 px-2">
        <div className="flex flex-wrap justify-center shadow-lg bg-white py-2 rounded-3xl gap-3">
          <button
            className="px-4 py-1 ml-2 bg-gray-600 rounded-full shadow-lg"
            onClick={() => setcolor("gray")}
          >
            gray
          </button>
          <button
            className="px-4 py-1 bg-red-600 rounded-full shadow-lg"
            onClick={() => setcolor("red")}
          >
            red
          </button>
          <button
            className="px-4 py-1 bg-green-600 rounded-full shadow-lg"
            onClick={() => setcolor("green")}
          >
            green
          </button>
          <button
            className="px-4 py-1 bg-blue-600 rounded-full shadow-lg"
            onClick={() => setcolor("blue")}
          >
            blue
          </button>
          <button
            className="px-4 py-1 bg-orange-600 rounded-full shadow-lg"
            onClick={() => setcolor("orange")}
          >
            orange
          </button>
          <button
            className="px-4 py-1 bg-purple-600 rounded-full shadow-lg"
            onClick={() => setcolor("purple")}
          >
            purple
          </button>
          <button
            className="mx-2 px-4 py-2 bg-black text-white rounded-full shadow-lg"
            onClick={() => setcolor("black")}
          >
            black
          </button>
        </div>
      </div>
    </div>
  );
}
