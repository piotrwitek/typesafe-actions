import { ActionType, createAction, createReducer, isOfType } from 'typesafe-actions';

type Todo = { id: string; title: string; done: boolean };

const ADD = 'todos/ADD';
const TOGGLE = 'todos/TOGGLE';
const REMOVE = 'todos/REMOVE';

const add = createAction(ADD)<Todo>();
const toggle = createAction(TOGGLE)<string>();
const remove = createAction(REMOVE)<string>();

const actions = { add, toggle, remove };
type TodoAction = ActionType<typeof actions>;

const reducer = createReducer<Todo[], TodoAction>([])
  .handleType(ADD, (state, action) => [...state, action.payload])
  .handleType(TOGGLE, (state, action) =>
    state.map(todo => todo.id === action.payload ? { ...todo, done: !todo.done } : todo)
  )
  .handleType(REMOVE, (state, action) => state.filter(todo => todo.id !== action.payload));

export { actions, reducer };

// A handler can narrow an incoming union using the same constants.
export function describe(action: TodoAction): string {
  if (isOfType(ADD, action)) return action.payload.title;
  if (isOfType(TOGGLE, action)) return 'Toggle ' + action.payload;
  return 'Remove ' + action.payload;
}
