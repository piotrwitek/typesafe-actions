import { ActionCreatorTypeMetadata } from './type-helpers';
import { checkIsAsyncAction } from './utils/async-action-tag';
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
 * @description type representing an object created by `createAsyncAction`
 */
export interface AsyncActionCreators {
  request: ActionCreator<{ type: string }>;
  success: ActionCreator<{ type: string }>;
  failure: ActionCreator<{ type: string }>;
  cancel?: ActionCreator<{ type: string }>;
}

/**
 * @description infer action type(s) from an action-creator or an async action
 */
type ActionOf<AC> = AC extends ActionCreator<{ type: string }>
  ? ReturnType<AC>
  : AC extends AsyncActionCreators
  ?
      | ReturnType<AC['request']>
      | ReturnType<AC['success']>
      | ReturnType<AC['failure']>
      | (AC extends Required<AsyncActionCreators>
          ? ReturnType<AC['cancel']>
          : never)
  : never;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s)
 * @description it works with discriminated union types
 */
export function isActionOf<AC extends ActionCreator<{ type: string }>>(
  actionCreator: AC | AC[],
  action: { type: string }
): action is ReturnType<AC>;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s)
 * @description it works with discriminated union types
 */
export function isActionOf<AC extends ActionCreator<{ type: string }>>(
  actionCreator: AC | AC[]
): (action: { type: string }) => action is ReturnType<AC>;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s) or any action-creator of given async action(s)
 * @description it works with discriminated union types
 */
export function isActionOf<
  AC extends ActionCreator<{ type: string }> | AsyncActionCreators
>(
  actionCreatorOrAsyncAction: AC | AC[],
  action: { type: string }
): action is ActionOf<AC>;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s) or any action-creator of given async action(s)
 * @description it works with discriminated union types
 */
export function isActionOf<
  AC extends ActionCreator<{ type: string }> | AsyncActionCreators
>(
  actionCreatorOrAsyncAction: AC | AC[]
): (action: { type: string }) => action is ActionOf<AC>;

/**
 * implementation
 */
export function isActionOf<
  AC extends ActionCreator<{ type: string }> | AsyncActionCreators
>(actionCreatorOrCreators: AC | AC[], action?: { type: string }) {
  if (checkIsEmpty(actionCreatorOrCreators)) {
    throwIsEmpty(1);
  }

  const actionCreators: Array<ActionCreator<{ type: string }>> = [];

  (Array.isArray(actionCreatorOrCreators)
    ? actionCreatorOrCreators
    : [actionCreatorOrCreators]
  ).forEach((arg: any, idx) => {
    if (checkIsAsyncAction(arg)) {
      actionCreators.push(arg.request, arg.success, arg.failure);
      if (arg.cancel) {
        actionCreators.push(arg.cancel);
      }
    } else {
      checkInvalidActionCreatorInArray(arg, idx);
      actionCreators.push(arg);
    }
  });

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
