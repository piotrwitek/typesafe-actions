import { ActionCreatorTypeMetadata } from './type-helpers';
import {
  checkInvalidActionCreatorInArray,
  checkIsEmpty,
  checkValidAsyncActionObject,
  throwIsEmpty,
} from './utils/validation';

export type ActionCreator<T extends { type: string }> = ((
  ...args: any[]
) => T) &
  ActionCreatorTypeMetadata<T['type']>;

/**
 * @description type representing an object with action-creators created by "createAsyncAction"
 */
export type AsyncActionObject = {
  request: ActionCreator<{ type: string }>;
  success: ActionCreator<{ type: string }>;
  failure: ActionCreator<{ type: string }>;
  cancel?: ActionCreator<{ type: string }>;
};

/**
 * @description infer a union of action types from an action-creator or an async action object
 */
export type ActionOrAsyncActionUnion<T> = T extends (
  ...args: any[]
) => infer TAction
  ? TAction
  : T extends {
      request: (...args: any[]) => infer TRequestAction;
      success: (...args: any[]) => infer TSuccessAction;
      failure: (...args: any[]) => infer TFailureAction;
    }
  ?
      | TRequestAction
      | TSuccessAction
      | TFailureAction
      | (T extends {
          cancel: (...args: any[]) => infer TCancelAction;
        }
          ? TCancelAction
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
 * @description (curried assert function) check if an action is the instance of given action-creator(s) or async action object(s) created by "createAsyncAction"
 * @description it works with discriminated union types
 */
export function isActionOf<
  T extends ActionCreator<{ type: string }> | AsyncActionObject
>(
  actionCreatorOrAsyncAction: T | T[],
  action: { type: string }
): action is ActionOrAsyncActionUnion<T>;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s) or async action object(s) created by "createAsyncAction"
 * @description it works with discriminated union types
 */
export function isActionOf<
  T extends ActionCreator<{ type: string }> | AsyncActionObject
>(
  actionCreatorOrAsyncAction: T | T[]
): (action: { type: string }) => action is ActionOrAsyncActionUnion<T>;

/**
 * implementation
 */
export function isActionOf<
  T extends ActionCreator<{ type: string }> | AsyncActionObject
>(actionCreatorOrCreators: T | T[], action?: { type: string }) {
  if (checkIsEmpty(actionCreatorOrCreators)) {
    throwIsEmpty(1);
  }

  const actionCreators = (Array.isArray(actionCreatorOrCreators)
    ? actionCreatorOrCreators
    : [actionCreatorOrCreators]
  ).reduce<Array<ActionCreator<{ type: string }>>>(
    (resolvedCreators, actionCreatorOrAsyncAction) =>
      resolvedCreators.concat(
        checkValidAsyncActionObject(actionCreatorOrAsyncAction)
          ? getAsyncActionCreators(
              actionCreatorOrAsyncAction as AsyncActionObject
            )
          : [actionCreatorOrAsyncAction as ActionCreator<{ type: string }>]
      ),
    []
  );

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

function getAsyncActionCreators(asyncAction: AsyncActionObject) {
  const { request, success, failure, cancel } = asyncAction;
  return [request, success, failure, cancel].filter(
    (actionCreator): actionCreator is ActionCreator<{ type: string }> =>
      actionCreator != null
  );
}
