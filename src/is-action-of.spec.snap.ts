import * as TH from './type-helpers';
import { createAsyncAction } from './create-async-action';
import { isActionOf } from './is-action-of';

import { actions } from './type-helpers-fixtures';
const {
  withTypeOnly,
  withPayload,
  withPayloadMeta,
  withMappedPayload,
  withMappedPayloadMeta,
  asyncAction,
} = actions;

const asyncActionWithCancel = createAsyncAction(
  'FETCH_TODOS_REQUEST',
  'FETCH_TODOS_SUCCESS',
  'FETCH_TODOS_FAILURE',
  'FETCH_TODOS_CANCEL'
)<undefined, string[], Error, undefined>();

/** HELPERS */

const typeOnlyAction = withTypeOnly();
const typeOnlyExpected = { type: 'WITH_TYPE_ONLY' };
const payloadAction = withPayload(2);
const payloadExpected = { type: 'WITH_PAYLOAD', payload: 2 };
const payloadMetaAction = withPayloadMeta(2, 'metaValue');
const payloadMetaExpected = {
  type: 'WITH_PAYLOAD_META',
  payload: 2,
  meta: 'metaValue',
};
const mappedPayloadAction = withMappedPayload(2);
const mappedPayloadExpected = { type: 'WITH_MAPPED_PAYLOAD', payload: 2 };
const mappedPayloadMetaAction = withMappedPayloadMeta(2, 'metaValue');
const mappedPayloadMetaExpected = {
  type: 'WITH_MAPPED_PAYLOAD_META',
  payload: 2,
  meta: 'metaValue',
};

const $action = [
  typeOnlyAction,
  payloadAction,
  payloadMetaAction,
  mappedPayloadAction,
  mappedPayloadMetaAction,
];

/** TESTS */

// @dts-jest:group should work with single action-creator arg
{
  // @dts-jest:pass:snap -> boolean
  isActionOf(withTypeOnly)(typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(withTypeOnly, typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(withTypeOnly)(payloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf(withTypeOnly, payloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly])(typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly], typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly])(payloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly], payloadAction); // => false
}

// @dts-jest:group should work with multiple action-creator args
{
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, withPayload])(typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, withPayload], typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, withPayload])(payloadAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, withPayload], payloadAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, withPayload])(mappedPayloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, withPayload], mappedPayloadAction); // => false
}

// @dts-jest:group should correctly assert for an array with 1 arg
{
  const actual = $action.filter(isActionOf([withTypeOnly]));
  // @dts-jest:pass:snap -> TH.EmptyAction<"WITH_TYPE_ONLY">[]
  actual; // => [typeOnlyExpected]
}

// @dts-jest:group should correctly assert for an array with 2 args
{
  const actual = $action.filter(isActionOf([withTypeOnly, withPayload]));
  // @dts-jest:pass:snap -> (TH.EmptyAction<"WITH_TYPE_ONLY"> | TH.PayloadAction<"WITH_PAYLOAD", number>)[]
  actual; // => [typeOnlyExpected, payloadExpected]
}

// @dts-jest:group should correctly assert for an array with 3 args
{
  const actual = $action.filter(
    isActionOf([withTypeOnly, withPayload, withPayloadMeta])
  );
  // @dts-jest:pass:snap -> (TH.EmptyAction<"WITH_TYPE_ONLY"> | TH.PayloadAction<"WITH_PAYLOAD", number> | TH.PayloadMetaAction<"WITH_PAYLOAD_META", number, string>)[]
  actual; // => [typeOnlyExpected,payloadExpected,payloadMetaExpected]
}

// @dts-jest:group should correctly assert for an array with 4 args
{
  const actual = $action.filter(
    isActionOf([withTypeOnly, withPayload, withPayloadMeta, withMappedPayload])
  );
  // @dts-jest:pass:snap -> (TH.EmptyAction<"WITH_TYPE_ONLY"> | TH.PayloadAction<"WITH_PAYLOAD", number> | TH.PayloadAction<"WITH_MAPPED_PAYLOAD", number> | TH.PayloadMetaAction<"WITH_PAYLOAD_META", number, string>)[]
  actual; // => [typeOnlyExpected,payloadExpected,payloadMetaExpected,mappedPayloadExpected]
}

// @dts-jest:group should correctly assert for an array with 5 args
{
  const actual = $action.filter(
    isActionOf([
      withTypeOnly,
      withPayload,
      withPayloadMeta,
      withMappedPayload,
      withMappedPayloadMeta,
    ])
  );
  // @dts-jest:pass:snap -> (TH.EmptyAction<"WITH_TYPE_ONLY"> | TH.PayloadAction<"WITH_PAYLOAD", number> | TH.PayloadAction<"WITH_MAPPED_PAYLOAD", number> | TH.PayloadMetaAction<"WITH_PAYLOAD_META", number, string> | TH.PayloadMetaAction<"WITH_MAPPED_PAYLOAD_META", number, string>)[]
  actual; // => [typeOnlyExpected,payloadExpected,payloadMetaExpected,mappedPayloadExpected,mappedPayloadMetaExpected]
}

// @dts-jest:group should correctly assert type with "any" action
{
  const action: any = withPayload(1234);

  if (isActionOf([withPayload, withPayloadMeta], action)) {
    // @dts-jest:pass:snap -> TH.PayloadAction<"WITH_PAYLOAD", number> | TH.PayloadMetaAction<"WITH_PAYLOAD_META", number, string>
    action; // => {"payload": 1234, "type": "WITH_PAYLOAD"}
  }
  if (isActionOf([withPayload, withPayloadMeta])(action)) {
    // @dts-jest:pass:snap -> TH.PayloadAction<"WITH_PAYLOAD", number> | TH.PayloadMetaAction<"WITH_PAYLOAD_META", number, string>
    action; // => {"payload": 1234, "type": "WITH_PAYLOAD"}
  }
}

// @dts-jest:group should work with async action object arg
{
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(asyncAction.request()); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, asyncAction.request()); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(
    asyncAction,
    asyncAction.success({ firstName: 'Piotr', lastName: 'Witek' })
  ); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(asyncAction.failure(new Error('oops'))); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(typeOnlyAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, typeOnlyAction); // => false
}

// @dts-jest:group should work with async action object with cancel arg
{
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncActionWithCancel, asyncActionWithCancel.request()); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncActionWithCancel)(asyncActionWithCancel.success(['todo'])); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(
    asyncActionWithCancel,
    asyncActionWithCancel.failure(new Error('oops'))
  ); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncActionWithCancel, asyncActionWithCancel.cancel()); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncActionWithCancel)(asyncAction.request()); // => false
}

// @dts-jest:group should work with mixed array of action-creators and async action objects
{
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, asyncAction])(typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, asyncAction], asyncAction.request()); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, asyncAction])(payloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf(
    [asyncAction, asyncActionWithCancel],
    asyncActionWithCancel.cancel()
  ); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction, asyncActionWithCancel])(payloadAction); // => false
}

// @dts-jest:group should correctly assert for async action object in filter
{
  const mixedActions = [
    typeOnlyAction,
    asyncAction.request(),
    asyncAction.success({ firstName: 'Piotr', lastName: 'Witek' }),
    asyncAction.failure(new Error('oops')),
    payloadAction,
  ];
  const actual = mixedActions.filter(isActionOf(asyncAction));
  // @dts-jest:pass:snap -> ("FETCH_USER_REQUEST" | "FETCH_USER_SUCCESS" | "FETCH_USER_FAILURE")[]
  actual.map(action => action.type); // => ['FETCH_USER_REQUEST', 'FETCH_USER_SUCCESS', 'FETCH_USER_FAILURE']
}

// @dts-jest:group should throw for invalid async action object arg
{
  const getErrorMessage = (fn: () => unknown) => {
    try {
      fn();
      return 'did not throw';
    } catch (e) {
      return (e as Error).message;
    }
  };
  // @dts-jest:pass:snap -> string
  getErrorMessage(() => isActionOf({ request: withTypeOnly } as any)); // => 'Argument 1 is invalid, it should be an action-creator instance from "typesafe-actions" or an async action object with "request", "success" and "failure" action-creators'
  // @dts-jest:pass:snap -> string
  getErrorMessage(() =>
    isActionOf([
      withTypeOnly,
      { request: withTypeOnly, success: withPayload },
    ] as any)
  ); // => 'Argument contains array with invalid element at index 1, it should be an action-creator instance from "typesafe-actions" or an async action object with "request", "success" and "failure" action-creators'
  // @dts-jest:pass:snap -> string
  getErrorMessage(() =>
    isActionOf({
      request: withTypeOnly,
      success: withPayload,
      failure: withPayloadMeta,
      cancel: 'FETCH_TODOS_CANCEL',
    } as any)
  ); // => 'Argument 1 is invalid, it should be an action-creator instance from "typesafe-actions" or an async action object with "request", "success" and "failure" action-creators'
}

// @dts-jest:group should correctly assert async action object type with "any" action
{
  const action: any = asyncAction.success({
    firstName: 'Piotr',
    lastName: 'Witek',
  });

  if (isActionOf(asyncAction, action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>
    action; // => {"payload": {"firstName": "Piotr", "lastName": "Witek"}, "type": "FETCH_USER_SUCCESS"}
  }
  const cancelAction: any = asyncActionWithCancel.cancel();
  if (isActionOf([withTypeOnly, asyncActionWithCancel])(cancelAction)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"WITH_TYPE_ONLY"> | TH.EmptyAction<"FETCH_TODOS_REQUEST"> | TH.PayloadAction<"FETCH_TODOS_SUCCESS", string[]> | TH.PayloadAction<"FETCH_TODOS_FAILURE", Error> | TH.EmptyAction<"FETCH_TODOS_CANCEL">
    cancelAction; // => {"type": "FETCH_TODOS_CANCEL"}
  }
}
