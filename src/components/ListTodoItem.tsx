import React, { useState } from "react";
import type { Action, Todo } from "../reducers/todosReducer";
import { Check, Pencil, Trash2, X } from "lucide-react";

interface Props {
  todo: Todo;
  dispatch: (action: Action) => void;
}
const ListTodoItem: React.FC<Props> = ({ todo, dispatch }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingTaskValue, setEditingTaskValue] = useState("");
  const [taskEdited, setTaskEdited] = useState<Todo>();
  return (
    <div className="flex flex-col gap-3 w-full mb-5 bg-gray-800 p-6 shadow rounded">
      {!!isEditing && taskEdited?.id === todo.id ? (
        <div className="flex flex-row w-full gap-3 justify-between">
          <input
            className="text-xl w-full bg-gray-700 px-3 rounded"
            type="text"
            name="task"
            value={editingTaskValue}
            onChange={(e) => setEditingTaskValue(e.target.value)}
            placeholder="Edit your task"
          />
          <div className="flex flex-row gap-3">
            <button
              title="Cancel"
              onClick={() => {
                setEditingTaskValue("");
                setIsEditing(false);
              }}
              className={`btn btn-sm bg-gray-500 text-black hover:bg-gray-600 p-2 cursor-pointer rounded text-xl`}
            >
              <X />
            </button>
            <button
              title="Save"
              onClick={() => {
                dispatch({
                  type: "edit",
                  payload: { id: todo.id, task: editingTaskValue },
                });

                setIsEditing(false);
              }}
              className="btn btn-sm bg-green-600 text-black hover:bg-green-700 p-2 cursor-pointer rounded text-xl"
            >
              <Check />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-row gap-3 w-full items-center justify-between">
          <div className="flex flex-row">
            <label
              onClick={() => setTaskEdited(todo)}
              className="flex flex-row items-center gap-2 cursor-pointer"
            >
              <input
                onClick={() => {
                  setTaskEdited(todo);
                  if (todo.id === taskEdited?.id) {
                    dispatch({
                      type: "toggle-complete",
                      payload: { id: todo.id },
                    });
                  }
                }}
                className="text-xl h-6 w-6 cursor-pointer"
                type="checkbox"
                name="completed"
                title="Complete"
                checked={todo.complete}
              />
              <span
                className={`text-xl ${
                  todo.complete
                    ? "line-through text-gray-500 decoration-gray-500"
                    : ""
                }`}
              >
                {todo.task}
              </span>
            </label>
          </div>
          <div className="flex flex-row gap-3">
            <button
              title="Edit"
              onClick={() => {
                setTaskEdited(todo);
                setEditingTaskValue(todo.task);
                setIsEditing(true);
              }}
              className="btn btn-sm bg-amber-500 text-black hover:bg-amber-600 p-2 cursor-pointer rounded text-xl"
            >
              <Pencil />
            </button>

            <button
              disabled={!todo.complete}
              title="delete"
              onClick={() =>
                dispatch({
                  type: "delete",
                  payload: { id: todo.id },
                })
              }
              className={`btn btn-sm bg-red-500 text-black hover:bg-red-600 p-2 cursor-pointer rounded text-xl disabled:opacity-10 disabled:cursor-not-allowed disabled:bg-gray-50`}
            >
              <Trash2 />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListTodoItem;
