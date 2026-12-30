import { ActionCreatorTypeMetadata } from './type-helpers';
import {
  checkIsEmpty,
  checkValidActionCreator,
  checkValidAsyncActionObject,
  throwInvalidActionCreatorOrAsyncActionObject,
  throwInvalidActionCreatorOrAsyncActionObjectInArray,
  throwIsEmpty,
} from './utils/validation';

export type ActionCreator<T extends { type: string }> = ((
  ...args: any[]
) => T) &
  ActionCreatorTypeMetadata<T['type']>;

type AnyActionCreator = ActionCreator<{ type: string }>;

/**
 * @description object returned by `createAsyncAction(...)()`, containing
 * `request`, `success` and `failure` action-creators (and optionally
 * `cancel`)
 */
export interface AsyncActionObject<
  TRequest extends AnyActionCreator = AnyActionCreator,
  TSuccess extends AnyActionCreator = AnyActionCreator,
  TFailure extends AnyActionCreator = AnyActionCreator,
  TCancel extends AnyActionCreator = AnyActionCreator
> {
  request: TRequest;
  success: TSuccess;
  failure: TFailure;
  cancel?: TCancel;
}

type AsyncActionObjectAction<
  TAAC extends AsyncActionObject<any, any, any, any>
> =
  | ReturnType<TAAC['request']>
  | ReturnType<TAAC['success']>
  | ReturnType<TAAC['failure']>
  | (TAAC extends { cancel: AnyActionCreator }
      ? ReturnType<TAAC['cancel']>
      : never);

type ActionCreatorOrAsyncActionObjectAction<
  T extends AnyActionCreator | AsyncActionObject<any, any, any, any>
> = T extends AnyActionCreator
  ? ReturnType<T>
  : T extends AsyncActionObject<any, any, any, any>
  ? AsyncActionObjectAction<T>
  : never;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s)
 * @description it works with discriminated union types
 */
export function isActionOf<AC extends AnyActionCreator>(
  actionCreator: AC | AC[],
  action: { type: string }
): action is ReturnType<AC>;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s)
 * @description it works with discriminated union types
 */
export function isActionOf<AC extends AnyActionCreator>(
  actionCreator: AC | AC[]
): (action: { type: string }) => action is ReturnType<AC>;

/**
 * @description (curried assert function) check if an action is the instance of
 * the `request`, `success`, `failure` or `cancel` action-creator of the given
 * async action object (as returned by `createAsyncAction(...)()`)
 * @description it works with discriminated union types
 */
export function isActionOf<TAAC extends AsyncActionObject<any, any, any, any>>(
  asyncActionObject: TAAC,
  action: { type: string }
): action is AsyncActionObjectAction<TAAC>;

/**
 * @description (curried assert function) check if an action is the instance of
 * the `request`, `success`, `failure` or `cancel` action-creator of the given
 * async action object (as returned by `createAsyncAction(...)()`)
 * @description it works with discriminated union types
 */
export function isActionOf<TAAC extends AsyncActionObject<any, any, any, any>>(
  asyncActionObject: TAAC
): (action: { type: string }) => action is AsyncActionObjectAction<TAAC>;

/**
 * @description (curried assert function) check if an action is the instance of
 * given action-creator(s) and/or async action object(s)
 * @description it works with discriminated union types
 */
export function isActionOf<
  T extends AnyActionCreator | AsyncActionObject<any, any, any, any>
>(
  actionCreatorsOrAsyncActionObjects: T[],
  action: { type: string }
): action is ActionCreatorOrAsyncActionObjectAction<T>;

/**
 * @description (curried assert function) check if an action is the instance of
 * given action-creator(s) and/or async action object(s)
 * @description it works with discriminated union types
 */
export function isActionOf<
  T extends AnyActionCreator | AsyncActionObject<any, any, any, any>
>(
  actionCreatorsOrAsyncActionObjects: T[]
): (action: {
  type: string;
}) => action is ActionCreatorOrAsyncActionObjectAction<T>;

/**
 * implementation
 */
export function isActionOf(
  actionCreatorOrCreators:
    | AnyActionCreator
    | AsyncActionObject
    | Array<AnyActionCreator | AsyncActionObject>,
  action?: { type: string }
) {
  if (checkIsEmpty(actionCreatorOrCreators)) {
    throwIsEmpty(1);
  }

  const isArrayArg = Array.isArray(actionCreatorOrCreators);
  const entries = isArrayArg
    ? (actionCreatorOrCreators as Array<AnyActionCreator | AsyncActionObject>)
    : [actionCreatorOrCreators as AnyActionCreator | AsyncActionObject];

  const actionCreators: AnyActionCreator[] = [];
  entries.forEach((entry, idx) => {
    if (entry == null) {
      throw new Error(
        `Argument contains array with empty element at index ${idx}`
      );
    } else if (checkValidActionCreator(entry)) {
      actionCreators.push(entry as AnyActionCreator);
    } else if (checkValidAsyncActionObject(entry)) {
      const { request, success, failure, cancel } = entry as AsyncActionObject;
      actionCreators.push(request, success, failure);
      if (cancel != null) {
        actionCreators.push(cancel);
      }
    } else if (isArrayArg) {
      throwInvalidActionCreatorOrAsyncActionObjectInArray(idx);
    } else {
      throwInvalidActionCreatorOrAsyncActionObject(1);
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
