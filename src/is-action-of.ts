import { ActionCreatorTypeMetadata } from './type-helpers';
import {
  checkInvalidActionCreatorInArray,
  checkIsEmpty,
  throwIsEmpty,
} from './utils/validation';

export type ActionCreator<T extends { type: string }> = ((
  ...args: any[]
) => T) &
  ActionCreatorTypeMetadata<T['type']>;

/**
 * @description an async action object created with "createAsyncAction",
 * containing request / success / failure (and optionally cancel) action-creators
 */
export interface AsyncActionCreator<
  TRequest extends ActionCreator<{ type: string }> = ActionCreator<{
    type: string;
  }>,
  TSuccess extends ActionCreator<{ type: string }> = ActionCreator<{
    type: string;
  }>,
  TFailure extends ActionCreator<{ type: string }> = ActionCreator<{
    type: string;
  }>,
  TCancel extends ActionCreator<{ type: string }> = ActionCreator<{
    type: string;
  }>
> {
  request: TRequest;
  success: TSuccess;
  failure: TFailure;
  cancel?: TCancel;
}

type AsyncActionOf<T> = T extends {
  request: infer TRequest;
  success: infer TSuccess;
  failure: infer TFailure;
}
  ?
      | ReturnType<Extract<TRequest, (...args: any[]) => any>>
      | ReturnType<Extract<TSuccess, (...args: any[]) => any>>
      | ReturnType<Extract<TFailure, (...args: any[]) => any>>
      | (T extends { cancel: infer TCancel }
          ? ReturnType<Extract<TCancel, (...args: any[]) => any>>
          : never)
  : never;

type ActionOf<T> = T extends (...args: any[]) => any
  ? ReturnType<T>
  : AsyncActionOf<T>;

function isAsyncActionCreator(
  arg: unknown
): arg is AsyncActionCreator<any, any, any, any> {
  if (arg == null || typeof arg !== 'object') {
    return false;
  }
  const candidate = arg as { [key: string]: unknown };
  return ['request', 'success', 'failure'].every(
    key =>
      typeof candidate[key] === 'function' &&
      typeof (candidate[key] as { getType?: unknown }).getType === 'function'
  );
}

function flattenActionCreators(
  actionCreatorOrCreators: unknown
): Array<ActionCreator<{ type: string }>> {
  const items = Array.isArray(actionCreatorOrCreators)
    ? actionCreatorOrCreators
    : [actionCreatorOrCreators];
  const flattened: Array<ActionCreator<{ type: string }>> = [];
  items.forEach(item => {
    if (isAsyncActionCreator(item)) {
      flattened.push(item.request, item.success, item.failure);
      if (item.cancel != null) {
        flattened.push(item.cancel);
      }
    } else {
      flattened.push(item as ActionCreator<{ type: string }>);
    }
  });
  return flattened;
}

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s)
 * @description it works with discriminated union types
 * @description it also accepts an async action object created with "createAsyncAction"
 * (matching its request / success / failure / cancel action-creators),
 * alone or mixed with regular action-creators in an array
 */
export function isActionOf<
  AC extends
    | ActionCreator<{ type: string }>
    | AsyncActionCreator<any, any, any, any>
>(actionCreator: AC | AC[], action: { type: string }): action is ActionOf<AC>;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s)
 * @description it works with discriminated union types
 * @description it also accepts an async action object created with "createAsyncAction"
 * (matching its request / success / failure / cancel action-creators),
 * alone or mixed with regular action-creators in an array
 */
export function isActionOf<
  AC extends
    | ActionCreator<{ type: string }>
    | AsyncActionCreator<any, any, any, any>
>(
  actionCreator: AC | AC[]
): (action: { type: string }) => action is ActionOf<AC>;

/**
 * implementation
 */
export function isActionOf(
  actionCreatorOrCreators: unknown,
  action?: { type: string }
) {
  if (checkIsEmpty(actionCreatorOrCreators)) {
    throwIsEmpty(1);
  }

  const actionCreators = flattenActionCreators(actionCreatorOrCreators);

  actionCreators.forEach(checkInvalidActionCreatorInArray);

  const assertFn = (_action: { type: string }) =>
    actionCreators.some(
      actionCreator => _action.type === actionCreator.getType!()
    );

  // 1 arg case => return curried version
  if (action === undefined) {
    return assertFn;
  }
  // 2 args case => invoke assertFn and return the result
  return assertFn(action);
}
