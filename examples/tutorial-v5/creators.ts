import { ActionType, createAction, createReducer, isActionOf } from 'typesafe-actions';

type Todo = { id: string; title: string; done: boolean };

// The type strings live only in the creators.
const add = createAction('todos/ADD')<Todo>();
const toggle = createAction('todos/TOGGLE')<string>();
const remove = createAction('todos/REMOVE')<string>();

const actions = { add, toggle, remove };
type TodoAction = ActionType<typeof actions>;

const reducer = createReducer<Todo[], TodoAction>([])
  .handleAction(add, (state, action) => [...state, action.payload])
  .handleAction(toggle, (state, action) =>
    state.map(todo => todo.id === action.payload ? { ...todo, done: !todo.done } : todo)
  )
  .handleAction(remove, (state, action) => state.filter(todo => todo.id !== action.payload));

export { actions, reducer };

export function describe(action: TodoAction): string {
  if (isActionOf(add, action)) return action.payload.title;
  if (isActionOf(toggle, action)) return 'Toggle ' + action.payload;
  return 'Remove ' + action.payload;
}
