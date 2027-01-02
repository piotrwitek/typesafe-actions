const ASYNC_ACTION_TAG = '@@typesafe-actions/async-action';

/**
 * @description mark an object as created by `createAsyncAction`
 * @description the tag is non-enumerable, so it doesn't show up when iterating over action-creators
 */
export function tagAsyncAction<T extends object>(asyncAction: T): T {
  return Object.defineProperty(asyncAction, ASYNC_ACTION_TAG, { value: true });
}

export function checkIsAsyncAction(arg: unknown): boolean {
  return arg != null && (arg as any)[ASYNC_ACTION_TAG] === true;
}
