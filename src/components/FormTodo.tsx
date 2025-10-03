import React, { useState } from "react";
import type { Action } from "../reducers/todosReducer";

interface Props {
  dispatch: (action: Action) => void;
}
const FormTodo: React.FC<Props> = ({ dispatch }) => {
  const [task, setTask] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();
    dispatch({ type: "add", payload: { task: task } });
    setTask("");
  };
  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-5">
        <div className="flex flex-row w-full justify-between gap-3">
          <input
            className="text-xl w-full bg-gray-700 px-3 rounded"
            type="text"
            name="task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="What task do you have in mind?"
          />
          <button
            title="Submit"
            className="btn btn-sm bg-green-600 text-black hover:bg-green-700 p-2 cursor-pointer rounded text-xl px-4"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormTodo;
