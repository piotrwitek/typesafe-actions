import { createAction } from './create-action';
import { createAsyncAction } from './create-async-action';
import { createReducer, createStore } from '@reduxjs/toolkit';
import * as TH from './type-helpers';

test('works with Redux Toolkit createReducer object map in a real store', () => {
  const initialState = { counter: 0 };

  const increment = createAction('INCREMENT')();
  const add = createAction('ADD')<number>();

  const reducer = createReducer(initialState, {
    [increment.type]: (state: { counter: number }) => {
      state.counter += 1;
    },
    [add.type]: (state: { counter: number }, action: TH.Action) => {
      if (add.match(action)) {
        state.counter += action.payload;
      }
    },
  });

  const store = createStore(reducer);

  store.dispatch(increment());
  store.dispatch(add(3));
  store.dispatch({ type: 'UNKNOWN' });

  expect(store.getState().counter).toBe(4);
});

test('works with Redux Toolkit createReducer builder in a real store', () => {
  const initialState = 0;

  const increment = createAction('INCREMENT')();
  const add = createAction('ADD')<number>();

  const reducer = createReducer(initialState, builder => {
    builder.addCase(increment, state => state + 1);
    builder.addCase(add, (state, action) => state + action.payload);
  });

  const store = createStore(reducer);

  store.dispatch(increment());
  store.dispatch(add(3));

  expect(store.getState()).toBe(4);
});

test('works with Redux Toolkit createReducer builder and async action creators in a real store', () => {
  type User = { firstName: string; lastName: string };
  interface UsersState {
    loading: boolean;
    users: User[];
    error: Error | undefined;
  }

  const initialState: UsersState = {
    loading: false,
    users: [],
    error: undefined,
  };

  const fetchUsers = createAsyncAction(
    'FETCH_USERS_REQUEST',
    'FETCH_USERS_SUCCESS',
    'FETCH_USERS_FAILURE',
    'FETCH_USERS_CANCEL'
  )<undefined, User[], Error, string>();

  const reducer = createReducer(initialState, builder => {
    builder.addCase(fetchUsers.request, state => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(fetchUsers.success, (state, action) => {
      state.loading = false;
      state.users = action.payload;
    });
    builder.addCase(fetchUsers.failure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
    builder.addCase(fetchUsers.cancel, state => {
      state.loading = false;
    });
  });

  const store = createStore(reducer);

  store.dispatch(fetchUsers.request());
  expect(store.getState().loading).toBe(true);

  store.dispatch(
    fetchUsers.success([{ firstName: 'Piotr', lastName: 'Witek' }])
  );
  expect(store.getState().loading).toBe(false);
  expect(store.getState().users).toEqual([
    { firstName: 'Piotr', lastName: 'Witek' },
  ]);

  store.dispatch(fetchUsers.request());
  store.dispatch(fetchUsers.cancel('reason'));
  expect(store.getState().loading).toBe(false);

  store.dispatch(fetchUsers.failure(Error('reason')));
  expect(store.getState().error!.message).toBe('reason');
});
