export const ACTIONS = {
  TOGGLE_COMPLETE: "toggle-complete",
  ADD: "add",
  EDIT: "edit",
  DELETE: "delete",
};

export interface Todo {
  id: number;
  task: string;
  complete: boolean;
}

export interface Action {
  type: "toggle-complete" | "add" | "edit" | "delete";
  payload: Partial<Todo>;
}
export const todosReduce = (todos: any, action: Action) => {
  const { type, payload } = action;

  switch (type) {
    case ACTIONS.ADD:
      if (!payload.task) return todos;
      const newTodo = {
        id: todos.length > 0 ? todos[0].id + 1 : 1,
        task: payload.task,
        complete: false,
      };
      return [newTodo, ...todos];
    case ACTIONS.EDIT:
      if (!payload.id || !payload.task) return todos;
      return todos.map((todo: Todo) => {
        if (todo.id === payload.id) {
          return { ...todo, task: payload.task };
        }
        return todo;
      });
    case ACTIONS.DELETE:
      if (!payload.id) return todos;
      const newTodos = todos.filter((todo: Todo) => todo.id !== payload.id);
      return [...newTodos];
    case ACTIONS.TOGGLE_COMPLETE:
      if (!payload.id) return todos;
      return todos.map((todo: Todo) => {
        if (todo.id === payload.id) {
          return { ...todo, complete: !todo.complete };
        }
        return todo;
      });
    default:
      return todos;
  }
};
