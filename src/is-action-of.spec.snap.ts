import * as TH from './type-helpers';
import { isActionOf } from './is-action-of';
import { createAsyncAction } from './create-async-action';

import { actions } from './type-helpers-fixtures';
const {
  withTypeOnly,
  withPayload,
  withPayloadMeta,
  withMappedPayload,
  withMappedPayloadMeta,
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

/** ASYNC HELPERS */

type Todo = { id: number; title: string };

const fetchTodosAsync = createAsyncAction(
  'FETCH_TODOS_REQUEST',
  'FETCH_TODOS_SUCCESS',
  'FETCH_TODOS_FAILURE'
)<undefined, Todo[], Error>();

const fetchTodosWithCancelAsync = createAsyncAction(
  'FETCH_TODOS_REQUEST',
  'FETCH_TODOS_SUCCESS',
  'FETCH_TODOS_FAILURE',
  'FETCH_TODOS_CANCEL'
)<undefined, Todo[], Error, string>();

const requestAction = fetchTodosAsync.request();
const requestExpected = { type: 'FETCH_TODOS_REQUEST' };
const successAction = fetchTodosAsync.success([{ id: 1, title: 'todo' }]);
const successExpected = {
  type: 'FETCH_TODOS_SUCCESS',
  payload: [{ id: 1, title: 'todo' }],
};
const failureAction = fetchTodosAsync.failure(Error('failure'));
const failureExpected = {
  type: 'FETCH_TODOS_FAILURE',
  payload: Error('failure'),
};
const cancelAction = fetchTodosWithCancelAsync.cancel('reason');

const $asyncAction = [requestAction, successAction, failureAction];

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

/** ASYNC ACTIONS */

// @dts-jest:group should work with single async action arg
{
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosAsync)(requestAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosAsync, requestAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosAsync)(successAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosAsync, successAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosAsync)(failureAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosAsync, failureAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosAsync)(typeOnlyAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosAsync, typeOnlyAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf([fetchTodosAsync])(successAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([fetchTodosAsync], successAction); // => true
}

// @dts-jest:group should work with async action with cancel
{
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosWithCancelAsync)(cancelAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosWithCancelAsync, cancelAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosWithCancelAsync)(requestAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf(fetchTodosAsync)(cancelAction); // => false
}

// @dts-jest:group should correctly assert for a filtered array with async action
{
  const actual = $asyncAction.filter(isActionOf(fetchTodosAsync));
  // @dts-jest:pass:snap -> (TH.EmptyAction<"FETCH_TODOS_REQUEST"> | TH.PayloadAction<"FETCH_TODOS_SUCCESS", Todo[]> | TH.PayloadAction<"FETCH_TODOS_FAILURE", Error>)[]
  actual; // => [requestExpected,successExpected,failureExpected]
}

// @dts-jest:group should work with mixed array of action-creators and async actions
{
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, fetchTodosAsync])(typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, fetchTodosAsync], typeOnlyAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, fetchTodosAsync])(successAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, fetchTodosAsync], successAction); // => true
  // @dts-jest:pass:snap -> boolean
  isActionOf([withTypeOnly, fetchTodosAsync])(payloadAction); // => false
  // @dts-jest:pass:snap -> boolean
  isActionOf([fetchTodosAsync, fetchTodosWithCancelAsync])(cancelAction); // => true
}

// @dts-jest:group should correctly assert type with "any" action and async action
{
  const action: any = fetchTodosAsync.success([{ id: 1, title: 'todo' }]);

  if (isActionOf(fetchTodosAsync, action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_TODOS_REQUEST"> | TH.PayloadAction<"FETCH_TODOS_SUCCESS", Todo[]> | TH.PayloadAction<"FETCH_TODOS_FAILURE", Error>
    action; // => {"payload": [{"id": 1, "title": "todo"}], "type": "FETCH_TODOS_SUCCESS"}
  }
  if (isActionOf(fetchTodosAsync)(action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_TODOS_REQUEST"> | TH.PayloadAction<"FETCH_TODOS_SUCCESS", Todo[]> | TH.PayloadAction<"FETCH_TODOS_FAILURE", Error>
    action; // => {"payload": [{"id": 1, "title": "todo"}], "type": "FETCH_TODOS_SUCCESS"}
  }
}

// @dts-jest:group should correctly assert type with "any" action and async action with cancel
{
  const action: any = fetchTodosWithCancelAsync.cancel('reason');

  if (isActionOf(fetchTodosWithCancelAsync, action)) {
    // @dts-jest:pass:snap -> TH.EmptyAction<"FETCH_TODOS_REQUEST"> | TH.PayloadAction<"FETCH_TODOS_SUCCESS", Todo[]> | TH.PayloadAction<"FETCH_TODOS_FAILURE", Error> | TH.PayloadAction<"FETCH_TODOS_CANCEL", string>
    action; // => {"payload": "reason", "type": "FETCH_TODOS_CANCEL"}
  }
}

/** RUNTIME TESTS */

describe('isActionOf with async actions (runtime)', () => {
  it('should match request, success and failure actions of an async action', () => {
    expect(isActionOf(fetchTodosAsync, requestAction)).toBe(true);
    expect(isActionOf(fetchTodosAsync, successAction)).toBe(true);
    expect(isActionOf(fetchTodosAsync, failureAction)).toBe(true);
    expect(isActionOf(fetchTodosAsync)(requestAction)).toBe(true);
  });

  it('should not match actions of other creators', () => {
    expect(isActionOf(fetchTodosAsync, typeOnlyAction)).toBe(false);
    expect(isActionOf(fetchTodosAsync, payloadAction)).toBe(false);
  });

  it('should match cancel action only when the async action defines it', () => {
    expect(isActionOf(fetchTodosWithCancelAsync, cancelAction)).toBe(true);
    expect(isActionOf(fetchTodosAsync, cancelAction)).toBe(false);
  });

  it('should work with mixed arrays of action-creators and async actions', () => {
    expect(isActionOf([withTypeOnly, fetchTodosAsync], typeOnlyAction)).toBe(
      true
    );
    expect(isActionOf([withTypeOnly, fetchTodosAsync], successAction)).toBe(
      true
    );
    expect(isActionOf([withTypeOnly, fetchTodosAsync], payloadAction)).toBe(
      false
    );
    expect(
      isActionOf([fetchTodosAsync, fetchTodosWithCancelAsync], cancelAction)
    ).toBe(true);
  });

  it('should filter an array of actions by an async action', () => {
    const actual = [...$asyncAction, typeOnlyAction].filter(
      isActionOf(fetchTodosAsync)
    );
    expect(actual).toEqual([requestAction, successAction, failureAction]);
  });
});
