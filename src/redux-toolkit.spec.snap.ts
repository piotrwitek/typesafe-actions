import { AnyAction, createReducer } from '@reduxjs/toolkit';
import * as TH from './type-helpers';
import { createAction } from './create-action';
import { createAsyncAction } from './create-async-action';
import { testType } from './utils/testing';

const initialState = 0;

const increment = createAction('INCREMENT')();
const add = createAction('ADD')<number>();

// @dts-jest:group createReducer object map with action creator "type" keys
{
  const reducer = createReducer(initialState, {
    [increment.type]: (state: number) => state + 1,
    [add.type]: (state: number, action: TH.Action) =>
      add.match(action) ? state + action.payload : state,
  });

  // @dts-jest:pass:snap -> number
  reducer(undefined, increment()); // => 1
  // @dts-jest:pass:snap -> number
  reducer(0, increment()); // => 1
  // @dts-jest:pass:snap -> number
  reducer(0, add(3)); // => 3
  // @dts-jest:pass:snap -> number
  reducer(1, add(3)); // => 4

  const unknownAction: AnyAction = { type: 'UNKNOWN' };
  // @dts-jest:pass:snap -> number
  reducer(1, unknownAction); // => 1
}

// @dts-jest:group createReducer builder with action creators
{
  // @dts-jest:pass:snap -> TH.Reducer<number, AnyAction>
  testType<TH.Reducer<number, AnyAction>>(
    createReducer(initialState, builder => {
      builder.addCase(increment, state => state + 1);
      builder.addCase(add, (state, action) => state + action.payload);
    })
  );

  const reducer = createReducer(initialState, builder => {
    builder.addCase(increment, state => state + 1);
    builder.addCase(add, (state, action) => state + action.payload);
  });

  // @dts-jest:pass:snap -> number
  reducer(undefined, increment()); // => 1
  // @dts-jest:pass:snap -> number
  reducer(1, add(3)); // => 4
}

// @dts-jest:group createReducer builder with async action creators
{
  type User = { firstName: string; lastName: string };
  interface UsersState {
    loading: boolean;
    users: User[];
    error: Error | undefined;
  }
  const initialStateUsers: UsersState = {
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

  // @dts-jest:pass:snap -> TH.Reducer<UsersState, AnyAction>
  testType<TH.Reducer<UsersState, AnyAction>>(
    createReducer(initialStateUsers, builder => {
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
    })
  );

  const reducer = createReducer(initialStateUsers, builder => {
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

  // @dts-jest:pass:snap -> UsersState
  reducer(
    undefined,
    fetchUsers.request()
  ); /* => {
    loading: true, users: [], error: undefined
  } */

  // @dts-jest:pass:snap -> UsersState
  reducer(
    undefined,
    fetchUsers.success([{ firstName: 'Piotr', lastName: 'Witek' }])
  ); /* => {
    loading: false, users: [{ firstName: 'Piotr', lastName: 'Witek' }], error: undefined
  } */

  // @dts-jest:pass:snap -> string
  reducer(undefined, fetchUsers.failure(Error('x'))).error!.message; // => 'x'

  // @dts-jest:pass:snap -> UsersState
  reducer(
    undefined,
    fetchUsers.cancel('reason')
  ); /* => {
    loading: false, users: [], error: undefined
  } */
}

// @dts-jest:group createReducer builder with async action creators (README example)
{
  type User = { firstName: string; lastName: string };
  interface UsersState {
    loading: boolean;
    users: User[];
    error?: Error;
  }
  const initialStateUsers: UsersState = { loading: false, users: [] };

  const fetchUsersAsync = createAsyncAction(
    'FETCH_USERS_REQUEST',
    'FETCH_USERS_SUCCESS',
    'FETCH_USERS_FAILURE'
  )<undefined, User[], Error>();

  const usersReducer = createReducer(initialStateUsers, builder => {
    builder.addCase(fetchUsersAsync.request, state => ({
      ...state,
      loading: true,
    }));
    builder.addCase(fetchUsersAsync.success, (state, action) => ({
      ...state,
      users: action.payload,
      loading: false,
    }));
    builder.addCase(fetchUsersAsync.failure, (state, action) => ({
      ...state,
      error: action.payload,
      loading: false,
    }));
  });

  // @dts-jest:pass:snap -> UsersState
  usersReducer(
    undefined,
    fetchUsersAsync.request()
  ); /* => {
    loading: true, users: []
  } */

  // @dts-jest:pass:snap -> UsersState
  usersReducer(
    undefined,
    fetchUsersAsync.success([{ firstName: 'Piotr', lastName: 'Witek' }])
  ); /* => {
    loading: false, users: [{ firstName: 'Piotr', lastName: 'Witek' }]
  } */

  // @dts-jest:pass:snap -> string
  usersReducer(undefined, fetchUsersAsync.failure(Error('x'))).error!.message; // => 'x'
}
