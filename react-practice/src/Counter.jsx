import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  reset,
  selectCount
} from "./counterSlice.js";

export default function Counter() {
  const count = useSelector(selectCount);
  const dispatch = useDispatch();

  return (
    <div className="rounded-xl bg-white p-6 text-center shadow-md">
      <h2 className="mb-4 text-2xl font-bold">
        Redux Counter
      </h2>

      <p className="mb-4 text-3xl">{count}</p>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => dispatch(decrement())}
          className="rounded-lg bg-stone-600 p-3 text-white"
        >
          Decrease
        </button>

        <button
          onClick={() => dispatch(increment())}
          className="rounded-lg bg-orange-600 p-3 text-white"
        >
          Increase
        </button>

        <button
          onClick={() => dispatch(reset())}
          className="rounded-lg bg-amber-800 p-3 text-white"
        >
          Reset
        </button>
      </div>
    </div>
  );
}