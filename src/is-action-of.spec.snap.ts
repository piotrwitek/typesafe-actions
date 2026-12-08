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

const asyncRequestAction = asyncAction.request();
const asyncRequestExpected = { type: 'FETCH_USER_REQUEST' };
const asyncSuccessAction = asyncAction.success({
  firstName: 'Piotr',
  lastName: 'Witek',
});
const asyncSuccessExpected = {
  type: 'FETCH_USER_SUCCESS',
  payload: { firstName: 'Piotr', lastName: 'Witek' },
};
const asyncFailureAction = asyncAction.failure(Error('reason'));

const asyncWithCancel = createAsyncAction(
  'FETCH_TODOS_REQUEST',
  'FETCH_TODOS_SUCCESS',
  'FETCH_TODOS_FAILURE',
  'FETCH_TODOS_CANCEL'
)<undefined, string[], Error, string>();
const asyncCancelAction = asyncWithCancel.cancel('reason');
const asyncCancelExpected = {
  type: 'FETCH_TODOS_CANCEL',
  payload: 'reason',
};

const asyncWithMappers = createAsyncAction(
  ['FETCH_POSTS_REQUEST', (id: number) => id],
  ['FETCH_POSTS_SUCCESS', (posts: string[]) => posts],
  ['FETCH_POSTS_FAILURE', (message: string) => Error(message)]
)();
const asyncMappedRequestAction = asyncWithMappers.request(1);

const $asyncAction = [asyncRequestAction, asyncSuccessAction, payloadAction];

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

// @dts-jest:group should work with single async action-creator arg
{
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(asyncRequestAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, asyncRequestAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(asyncSuccessAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, asyncSuccessAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(asyncFailureAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, asyncFailureAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(payloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, payloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction])(asyncSuccessAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction], asyncSuccessAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction])(payloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction], payloadAction); // => false
}

// @dts-jest:group should correctly assert for an array with async action-creator arg
{
  const actual = $asyncAction.filter(isActionOf(asyncAction));
  // @dts-jest:pass:snap -> (TH.PayloadAction<"WITH_PAYLOAD", number> | TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }>)[]
  actual; // => [asyncRequestExpected, asyncSuccessExpected]
}

// @dts-jest:group should correctly assert type with async action-creator and "any" action
{
  const action: any = asyncAction.success({
    firstName: 'Piotr',
    lastName: 'Witek',
  });

  if (isActionOf(asyncAction, action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>
    action; // => {"payload": {"firstName": "Piotr", "lastName": "Witek"}, "type": "FETCH_USER_SUCCESS"}
  }
  if (isActionOf(asyncAction)(action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>
    action; // => {"payload": {"firstName": "Piotr", "lastName": "Witek"}, "type": "FETCH_USER_SUCCESS"}
  }
}

// @dts-jest:group should work with async action-creator with cancel arg
{
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncWithCancel)(asyncCancelAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncWithCancel, asyncCancelAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncWithCancel)(asyncWithCancel.request()); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction)(asyncCancelAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncAction, asyncCancelAction); // => false

  const action: any = asyncWithCancel.cancel('reason');

  if (isActionOf(asyncWithCancel, action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_TODOS_REQUEST"> | TH.PayloadAction<"FETCH_TODOS_SUCCESS", string[]> | TH.PayloadAction<"FETCH_TODOS_FAILURE", Error> | TH.PayloadAction<"FETCH_TODOS_CANCEL", string>
    action; // => {"payload": "reason", "type": "FETCH_TODOS_CANCEL"}
  }
}

// @dts-jest:group should work with async action-creator created with payload creators
{
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncWithMappers)(asyncMappedRequestAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncWithMappers, asyncMappedRequestAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncWithMappers)(asyncWithMappers.success(['a', 'b'])); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncWithMappers)(asyncRequestAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf(asyncWithMappers, asyncRequestAction); // => false
}

// @dts-jest:group should work with multiple async action-creator args
{
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction, asyncWithCancel])(asyncRequestAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction, asyncWithCancel], asyncRequestAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction, asyncWithCancel])(asyncCancelAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction, asyncWithCancel], asyncCancelAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction, asyncWithCancel])(payloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction, asyncWithCancel], payloadAction); // => false
}

// @dts-jest:group should work with mixed action-creator and async action-creator args
{
  // @dts-jest:pass:snap -> boolean
  isActionOf([withPayload, asyncAction])(payloadAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withPayload, asyncAction], payloadAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withPayload, asyncAction])(asyncSuccessAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withPayload, asyncAction], asyncSuccessAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction, withTypeOnly])(typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([asyncAction, withTypeOnly], typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withPayload, asyncAction])(mappedPayloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf([withPayload, asyncAction], mappedPayloadAction); // => false

  const action: { type: string } = withPayload(1234);

  if (isActionOf([withPayload, asyncAction], action)) {
    // @dts-jest:pass:snap -> TH.PayloadAction<"WITH_PAYLOAD", number> | TH.EmptyAction<"FETCH_USER_REQUEST"> | TH.PayloadAction<"FETCH_USER_SUCCESS", { firstName: string; lastName: string; }> | TH.PayloadAction<"FETCH_USER_FAILURE", Error>
    action; // => {"payload": 1234, "type": "WITH_PAYLOAD"}
  }
}
