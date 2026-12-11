import {
  TypeConstant,
  ActionCreator,
  Action,
  ActionCreatorMetadata,
} from '../type-helpers';
import { action } from '../action';

export type PayloadMetaAction<
  T extends TypeConstant,
  P,
  M
> = P extends undefined
  ? M extends undefined
    ? { type: T }
    : { type: T; meta: M }
  : M extends undefined
  ? { type: T; payload: P }
  : { type: T; payload: P; meta: M };

/**
 * @description typesafe action-creator factory
 */
export function createAction<
  T extends TypeConstant,
  AC extends ActionCreator<T> = () => { type: T }
>(
  type: T,
  createHandler?: (
    actionCallback: <P = undefined, M = undefined>(
      payload?: P,
      meta?: M
    ) => PayloadMetaAction<T, P, M>
  ) => AC
): AC & ActionCreatorMetadata<T, Action<T> & ReturnType<AC>> {
  // validation is already done in action function

  const actionCreator: AC =
    createHandler == null
      ? ((() => action(type)) as AC)
      : createHandler(action.bind(null, type) as Parameters<
          typeof createHandler
        >[0]);

  const typeMeta = {
    type,
    getType: () => type,
    match: (a: Action): a is Action<T> & ReturnType<AC> =>
      a != null && a.type === type,
    // redux-actions compatibility
    toString: () => type,
  } as ActionCreatorMetadata<T, Action<T> & ReturnType<AC>>;

  return Object.assign(actionCreator, typeMeta);
}
