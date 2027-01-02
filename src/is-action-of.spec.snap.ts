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

// @dts-jest:group should work with async action
{
  const request = asyncAction.request();
  const success = asyncAction.success({ firstName: 'P', lastName: 'W' });
  const failure = asyncAction.failure(Error('reason'));

  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(request); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, request); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(success); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, success); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(failure); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, failure); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(typeOnlyAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, typeOnlyAction); // => false

  const $mixed = [typeOnlyAction, request, payloadAction, success, failure];
  const actual = $mixed.filter(isActionOf(asyncAction));
  // @dts-jest:pass:snap -> (TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>)[]
  actual; // => [request, success, failure]

  const action: any = success;
  if (isActionOf(asyncAction, action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>
    action; // => success
  }
  if (isActionOf(asyncAction)(action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>
    action; // => success
  }
}

// @dts-jest:group should work with async action with cancel and mappers
{
  const fetchUser = createAsyncAction(
    'FETCH_REQUEST',
    ['FETCH_SUCCESS', (id: number) => `user ${id}`],
    [
      'FETCH_FAILURE',
      (error: Error, meta: number) => error,
      (error: Error, meta: number) => meta,
    ],
    'FETCH_CANCEL'
  )();

  const action: any = fetchUser.cancel();
  if (isActionOf(fetchUser, action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_REQUEST"> | TH.PayloadAction<"FETCH_SUCCESS", string> | TH.PayloadMetaAction<"FETCH_FAILURE", Error, number> | TH.EmptyAction<"FETCH_CANCEL">
    action; // => {"type": "FETCH_CANCEL"}
  }
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchUser, fetchUser.success(1)); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, fetchUser.cancel()); // => false
}

// @dts-jest:group should work with an array of async actions and action-creators
{
  const fetchItem = createAsyncAction(
    'FETCH_ITEM_REQUEST',
    'FETCH_ITEM_SUCCESS',
    'FETCH_ITEM_FAILURE'
  )<number, string, Error>();
  const asyncActions = [
    asyncAction.request(),
    asyncAction.success({ firstName: 'P', lastName: 'W' }),
    asyncAction.failure(Error('reason')),
  ];
  const itemActions = [
    fetchItem.request(1),
    fetchItem.success('item'),
    fetchItem.failure(Error('reason')),
  ];
  const $mixed = [
    typeOnlyAction,
    payloadAction,
    ...asyncActions,
    ...itemActions,
  ];

  const actual1 = $mixed.filter(isActionOf([asyncAction]));
  // @dts-jest:pass:snap -> (TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>)[]
  actual1; // => asyncActions

  const actual2 = $mixed.filter(isActionOf([asyncAction, fetchItem]));
  // @dts-jest:pass:snap -> (TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error> | TH.PayloadAction<"FETCH_ITEM_REQUEST", number> | TH.PayloadAction<"FETCH_ITEM_SUCCESS", string> | TH.PayloadAction<"FETCH_ITEM_FAILURE", Error>)[]
  actual2; // => [...asyncActions, ...itemActions]

  const actual3 = $mixed.filter(isActionOf([withTypeOnly, asyncAction]));
  // @dts-jest:pass:snap -> (TH.EmptyAction<"WITH_TYPE_ONLY"> | TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>)[]
  actual3; // => [typeOnlyAction, ...asyncActions]

  const action: any = payloadAction;
  if (isActionOf([withPayload, asyncAction], action)) {
    // @dts-jest:pass:snap -> TH.PayloadAction<"WITH_PAYLOAD", number> | TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>
    action; // => payloadAction
  }
}

// @dts-jest:group should reject invalid async action
{
  const getErrorMessage = (fn: () => void): string | undefined => {
    try {
      fn();
    } catch (error) {
      return error.message;
    }
  };
  const fetchItem = createAsyncAction('REQUEST', 'SUCCESS', 'FAILURE');
  const { request, success, failure } = asyncAction;

  // @dts-jest:fail
  isActionOf(fetchItem);
  // @dts-jest:fail
  isActionOf({ request, success });

  // not created by `createAsyncAction`
  // @dts-jest:pass
  getErrorMessage(() => isActionOf({ request, success, failure })); // => 'Argument contains array with invalid element at index 0, it should be an action-creator instance from "typesafe-actions"'
  // index points to the element in the passed array
  // @dts-jest:pass
  getErrorMessage(() => isActionOf([asyncAction, null as any])); // => 'Argument contains array with empty element at index 1'
}
