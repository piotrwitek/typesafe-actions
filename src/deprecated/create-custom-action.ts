import {
  ActionCreator,
  TypeConstant,
  Action,
  ActionCreatorMetadata,
} from '../type-helpers';
import {
  checkIsEmpty,
  throwIsEmpty,
  checkInvalidActionType,
  throwInvalidActionType,
} from '../utils/validation';

/**
 * @description create custom action-creator using constructor function with injected type argument
 */
export function createCustomAction<
  T extends TypeConstant,
  AC extends ActionCreator<T> = () => { type: T }
>(
  type: T,
  createHandler?: (type: T) => AC
): AC & ActionCreatorMetadata<T, Action<T> & ReturnType<AC>> {
  if (checkIsEmpty(type)) {
    throwIsEmpty(1);
  }

  if (checkInvalidActionType(type)) {
    throwInvalidActionType(1);
  }

  const actionCreator: AC =
    createHandler != null ? createHandler(type) : ((() => ({ type })) as AC);

  const typeMeta = {
    type,
    getType: () => type,
    match: (action: Action): action is Action<T> & ReturnType<AC> =>
      action != null && action.type === type,
    // redux-actions compatibility
    toString: () => type,
  } as ActionCreatorMetadata<T, Action<T> & ReturnType<AC>>;

  return Object.assign(actionCreator, typeMeta);
}
