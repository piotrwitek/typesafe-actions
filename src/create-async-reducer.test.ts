import { createAsyncAction } from './create-async-action';
import {
  createAsyncReducer,
  createLoadingReducer,
  createErrorReducer,
} from './create-async-reducer';

const fetchUser = createAsyncAction(
  'FETCH_USER_REQUEST',
  'FETCH_USER_SUCCESS',
  'FETCH_USER_FAILURE',
  'FETCH_USER_CANCEL'
)<void, { name: string }, Error, void>();

describe('createAsyncReducer', () => {
  const reducer = createAsyncReducer(fetchUser, 'idle', {
    request: () => 'loading',
    success: (_state, action) => `loaded:${action.payload.name}`,
    failure: (_state, action) => `error:${action.payload.message}`,
    cancel: () => 'cancelled',
  });

  it('returns initial state for unrelated actions', () => {
    expect(reducer(undefined, { type: 'OTHER' } as any)).toBe('idle');
  });
  it('handles request/success/failure/cancel with typed payloads', () => {
    expect(reducer('idle', fetchUser.request())).toBe('loading');
    expect(reducer('loading', fetchUser.success({ name: 'Ada' }))).toBe(
      'loaded:Ada'
    );
    expect(reducer('loading', fetchUser.failure(new Error('boom')))).toBe(
      'error:boom'
    );
    expect(reducer('loading', fetchUser.cancel())).toBe('cancelled');
  });
  it('keeps state for phases without a handler', () => {
    const partial = createAsyncReducer(fetchUser, 0, {
      success: () => 1,
    });
    expect(partial(5, fetchUser.request())).toBe(5);
    expect(partial(5, fetchUser.success({ name: 'Ada' }))).toBe(1);
  });
});

describe('createLoadingReducer / createErrorReducer', () => {
  it('loading toggles across the async lifecycle', () => {
    const loading = createLoadingReducer(fetchUser);
    expect(loading(undefined, { type: 'OTHER' } as any)).toBe(false);
    expect(loading(false, fetchUser.request())).toBe(true);
    expect(loading(true, fetchUser.success({ name: 'Ada' }))).toBe(false);
    expect(loading(true, fetchUser.failure(new Error('x')))).toBe(false);
    expect(loading(true, fetchUser.cancel())).toBe(false);
  });
  it('error stores failure payload and clears on request/success', () => {
    const error = createErrorReducer(fetchUser);
    const err = new Error('nope');
    expect(error(undefined, { type: 'OTHER' } as any)).toBeNull();
    expect(error(null, fetchUser.failure(err))).toBe(err);
    expect(error(err, fetchUser.request())).toBeNull();
    expect(error(err, fetchUser.success({ name: 'Ada' }))).toBeNull();
  });
});
