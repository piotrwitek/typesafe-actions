import { getType } from './get-type';
import { Action, Reducer } from './type-helpers';

export type AsyncActionCreators<
  TRequestAction extends Action = Action,
  TSuccessAction extends Action = Action,
  TFailureAction extends Action = Action,
  TCancelAction extends Action = Action
> = {
  request: (...args: any[]) => TRequestAction;
  success: (...args: any[]) => TSuccessAction;
  failure: (...args: any[]) => TFailureAction;
  cancel?: (...args: any[]) => TCancelAction;
};

export type AsyncReducerHandlers<
  TState,
  TRequestAction extends Action,
  TSuccessAction extends Action,
  TFailureAction extends Action,
  TCancelAction extends Action
> = {
  request?: (state: TState, action: TRequestAction) => TState;
  success?: (state: TState, action: TSuccessAction) => TState;
  failure?: (state: TState, action: TFailureAction) => TState;
  cancel?: (state: TState, action: TCancelAction) => TState;
};

/**
 * Creates a reducer handling the request/success/failure(/cancel) actions of
 * an async action creator created with `createAsyncAction`, without manually
 * switching on action types. Unhandled phases and unrelated actions return
 * the current state unchanged.
 *
 * @example
 * const loadingReducer = createAsyncReducer(fetchUser, false, {
 *   request: () => true,
 *   success: () => false,
 *   failure: () => false,
 * });
 */
export function createAsyncReducer<
  TState,
  TRequestAction extends Action,
  TSuccessAction extends Action,
  TFailureAction extends Action,
  TCancelAction extends Action = Action
>(
  asyncAction: AsyncActionCreators<
    TRequestAction,
    TSuccessAction,
    TFailureAction,
    TCancelAction
  >,
  initialState: TState,
  handlers: AsyncReducerHandlers<
    TState,
    TRequestAction,
    TSuccessAction,
    TFailureAction,
    TCancelAction
  >
): Reducer<
  TState,
  TRequestAction | TSuccessAction | TFailureAction | TCancelAction
> {
  const handlersByType: Record<string, Function | undefined> = {
    [getType(asyncAction.request)]: handlers.request,
    [getType(asyncAction.success)]: handlers.success,
    [getType(asyncAction.failure)]: handlers.failure,
  };
  if (asyncAction.cancel != null) {
    handlersByType[getType(asyncAction.cancel)] = handlers.cancel;
  }

  return (state = initialState, action) => {
    const handler = handlersByType[action.type as string];
    return handler != null ? handler(state, action) : state;
  };
}

/** One-line loading reducer: true on request, false on success/failure/cancel. */
export function createLoadingReducer<
  TRequestAction extends Action,
  TSuccessAction extends Action,
  TFailureAction extends Action,
  TCancelAction extends Action = Action
>(
  asyncAction: AsyncActionCreators<
    TRequestAction,
    TSuccessAction,
    TFailureAction,
    TCancelAction
  >
): Reducer<
  boolean,
  TRequestAction | TSuccessAction | TFailureAction | TCancelAction
> {
  return createAsyncReducer(asyncAction, false, {
    request: () => true,
    success: () => false,
    failure: () => false,
    cancel: () => false,
  });
}

/**
 * One-line error reducer: stores the failure payload (typed via the failure
 * action), cleared on request and success.
 */
export function createErrorReducer<
  TError,
  TRequestAction extends Action,
  TSuccessAction extends Action,
  TFailureAction extends Action & { payload: TError },
  TCancelAction extends Action = Action
>(
  asyncAction: AsyncActionCreators<
    TRequestAction,
    TSuccessAction,
    TFailureAction,
    TCancelAction
  >
): Reducer<
  TError | null,
  TRequestAction | TSuccessAction | TFailureAction | TCancelAction
> {
  return createAsyncReducer<
    TError | null,
    TRequestAction,
    TSuccessAction,
    TFailureAction,
    TCancelAction
  >(asyncAction, null, {
    request: () => null,
    success: () => null,
    failure: (_state, action) => action.payload,
  });
}
