import { ActionCreatorTypeMetadata } from './type-helpers';
import {
  checkInvalidActionCreatorInArray,
  checkIsEmpty,
  checkValidAsyncActionCreator,
  throwIsEmpty,
} from './utils/validation';

export type ActionCreator<T extends { type: string }> = ((
  ...args: any[]
) => T) &
  ActionCreatorTypeMetadata<T['type']>;

/**
 * @description type representing an async action-creator object created by "createAsyncAction"
 * @description it contains `request`, `success` and `failure` action-creators
 * and a `cancel` action-creator when it was created with a cancel type argument
 */
export type AsyncActionCreator<
  TRequestAction extends { type: string },
  TSuccessAction extends { type: string },
  TFailureAction extends { type: string },
  TCancelAction extends { type: string } = never
> = {
  request: ActionCreator<TRequestAction>;
  success: ActionCreator<TSuccessAction>;
  failure: ActionCreator<TFailureAction>;
  cancel?: ActionCreator<TCancelAction>;
};

type ActionReturnType<T> = T extends (...args: any[]) => infer TReturn
  ? TReturn extends { type: string }
    ? TReturn
    : never
  : never;

// drop members with a widened `string` type constant, e.g. inferred from
// the constraint fallback of an async action-creator generic parameter
type ExcludeWideAction<TAction> = TAction extends { type: string }
  ? string extends TAction['type']
    ? never
    : TAction
  : TAction;

type ActionFromCreator<TCreator> = TCreator extends (...args: any[]) => any
  ? ExcludeWideAction<ActionReturnType<TCreator>>
  : TCreator extends { request: any; success: any; failure: any }
  ? ExcludeWideAction<
      | ActionReturnType<TCreator['request']>
      | ActionReturnType<TCreator['success']>
      | ActionReturnType<TCreator['failure']>
      | (TCreator extends { cancel: any }
          ? ActionReturnType<TCreator['cancel']>
          : never)
    >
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
 * @description (curried assert function) check if an action is the instance of given async action-creator created by "createAsyncAction"
 * @description it works with discriminated union types
 */
export function isActionOf<
  TRequestAction extends { type: string },
  TSuccessAction extends { type: string },
  TFailureAction extends { type: string },
  TCancelAction extends { type: string } = never
>(
  asyncActionCreator: AsyncActionCreator<
    TRequestAction,
    TSuccessAction,
    TFailureAction,
    TCancelAction
  >,
  action: { type: string }
): action is TRequestAction | TSuccessAction | TFailureAction | TCancelAction;

/**
 * @description (curried assert function) check if an action is the instance of given async action-creator created by "createAsyncAction"
 * @description it works with discriminated union types
 */
export function isActionOf<
  TRequestAction extends { type: string },
  TSuccessAction extends { type: string },
  TFailureAction extends { type: string },
  TCancelAction extends { type: string } = never
>(
  asyncActionCreator: AsyncActionCreator<
    TRequestAction,
    TSuccessAction,
    TFailureAction,
    TCancelAction
  >
): (action: {
  type: string;
}) => action is
  | TRequestAction
  | TSuccessAction
  | TFailureAction
  | TCancelAction;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s) and/or async action-creator(s) created by "createAsyncAction"
 * @description it works with discriminated union types
 */
export function isActionOf<
  TCreator extends
    | ActionCreator<{ type: string }>
    | AsyncActionCreator<
        { type: string },
        { type: string },
        { type: string },
        { type: string }
      >
>(
  actionCreators: TCreator[],
  action: { type: string }
): action is ActionFromCreator<TCreator>;

/**
 * @description (curried assert function) check if an action is the instance of given action-creator(s) and/or async action-creator(s) created by "createAsyncAction"
 * @description it works with discriminated union types
 */
export function isActionOf<
  TCreator extends
    | ActionCreator<{ type: string }>
    | AsyncActionCreator<
        { type: string },
        { type: string },
        { type: string },
        { type: string }
      >
>(
  actionCreators: TCreator[]
): (action: { type: string }) => action is ActionFromCreator<TCreator>;

/**
 * implementation
 */
export function isActionOf<
  TCreator extends
    | ActionCreator<{ type: string }>
    | AsyncActionCreator<
        { type: string },
        { type: string },
        { type: string },
        { type: string }
      >
>(actionCreatorOrCreators: TCreator | TCreator[], action?: { type: string }) {
  if (checkIsEmpty(actionCreatorOrCreators)) {
    throwIsEmpty(1);
  }

  const creatorsOrAsyncCreators = Array.isArray(actionCreatorOrCreators)
    ? actionCreatorOrCreators
    : [actionCreatorOrCreators];

  const actionCreators: Array<ActionCreator<{ type: string }>> = [];

  creatorsOrAsyncCreators.forEach(creatorOrAsyncCreator => {
    if (checkValidAsyncActionCreator(creatorOrAsyncCreator)) {
      actionCreators.push(
        creatorOrAsyncCreator.request as ActionCreator<{ type: string }>,
        creatorOrAsyncCreator.success as ActionCreator<{ type: string }>,
        creatorOrAsyncCreator.failure as ActionCreator<{ type: string }>
      );
      if (creatorOrAsyncCreator.cancel != null) {
        actionCreators.push(creatorOrAsyncCreator.cancel as ActionCreator<{
          type: string;
        }>);
      }
    } else {
      actionCreators.push(creatorOrAsyncCreator as ActionCreator<{
        type: string;
      }>);
    }
  });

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
