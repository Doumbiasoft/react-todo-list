import React from "react";
import { type Action, type Todo } from "../reducers/todosReducer";
import ListTodoItem from "./ListTodoItem";
import noTask from "../assets/images/todo_empty.png";
interface Props {
  todos: Todo[];
  dispatch: (action: Action) => void;
}
const ListTodo: React.FC<Props> = ({ todos, dispatch }) => {
  return (
    <>
      <div className="flex flex-col mt-5 w-full">
        {todos.map((todo) => (
          <ListTodoItem key={todo.id} todo={todo} dispatch={dispatch} />
        ))}
        {todos.length === 0 && (
          <div className="w-full justify-center items-center">
            <div className="flex flex-col justify-center items-center">
              <img src={noTask} alt="Notes" className="w-60 h-60 mt-28" />
              <div className="flex flex-col justify-center items-center text-center">
                <h1>Add new tasks to stay on top of things! ✨</h1>
                <h1 className="text-gray-500">Anything you have in mind</h1>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ListTodo;
