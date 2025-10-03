import React, { useReducer } from "react";
import { todosReduce } from "../reducers/todosReducer";
import ListTodo from "../components/ListTodo";
import FormTodo from "../components/FormTodo";

const TodosPage: React.FC = () => {
  const [todos, dispatch] = useReducer(todosReduce, [
    // {
    //   id: 2,
    //   task: "Do laundry on Saturday",
    //   complete: false,
    // },
    // {
    //   id: 1,
    //   task: "Do my homework",
    //   complete: false,
    // },
  ]);

  return (
    <>
      <h1 className="text-4xl font-extrabold text-white mb-10">Todo List</h1>
      <FormTodo dispatch={dispatch} />
      <ListTodo todos={todos} dispatch={dispatch} />
    </>
  );
};

export default TodosPage;
