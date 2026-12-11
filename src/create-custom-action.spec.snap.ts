import * as T from './type-helpers';
import { createCustomAction } from './create-custom-action';
import { testType } from './utils/testing';

// @dts-jest:group toString() method return a type
{
  const actionCreator = createCustomAction('CREATE_CUSTOM_ACTION');
  // @dts-jest:pass:snap -> string
  actionCreator.toString(); // => 'CREATE_CUSTOM_ACTION'
}

// @dts-jest:group Redux Toolkit-compatible metadata
{
  const actionCreator = createCustomAction(
    'CREATE_CUSTOM_ACTION',
    (id: number) => ({ payload: id })
  );

  // @dts-jest:pass:snap -> "CREATE_CUSTOM_ACTION"
  actionCreator.type; // => 'CREATE_CUSTOM_ACTION'
  // @dts-jest:pass:snap -> boolean
  actionCreator.match(actionCreator(1)); // => true
  // @dts-jest:pass:snap -> boolean
  actionCreator.match({ type: 'OTHER_ACTION' }); // => false

  const action: T.Action = { type: 'CREATE_CUSTOM_ACTION' };
  if (actionCreator.match(action)) {
    // @dts-jest:pass:snap -> { type: "CREATE_CUSTOM_ACTION"; payload: number; }
    testType<{ type: 'CREATE_CUSTOM_ACTION'; payload: number }>(action);
    // @dts-jest:fail:snap -> Argument of type '{ type: "CREATE_CUSTOM_ACTION"; payload: number; }' is not assignable to parameter of type '{ type: "CREATE_CUSTOM_ACTION"; payload: string; }'.
    testType<{ type: 'CREATE_CUSTOM_ACTION'; payload: string }>(action);
    // @dts-jest:fail:snap -> Argument of type 'number' is not assignable to parameter of type 'string | undefined'.
    testType<string>(action.payload);
  }
}

// @dts-jest:group with symbol
{
  const CREATE_CUSTOM_ACTION = Symbol(1);
  const withSymbol = createCustomAction(CREATE_CUSTOM_ACTION as any);
  // @dts-jest:pass:snap -> { type: any; }
  withSymbol(); // => { type: CREATE_CUSTOM_ACTION }
}

// @dts-jest:group with type only
{
  const withTypeOnly = createCustomAction('CREATE_CUSTOM_ACTION');
  // @dts-jest:pass:snap -> { type: "CREATE_CUSTOM_ACTION"; }
  withTypeOnly(); // => { type: 'CREATE_CUSTOM_ACTION' }
}

// @dts-jest:group with payload
{
  const withPayload = createCustomAction(
    'CREATE_CUSTOM_ACTION',
    (id: number) => ({ payload: id })
  );
  // @dts-jest:pass:snap -> { type: "CREATE_CUSTOM_ACTION"; payload: number; }
  withPayload(1); // => { type: 'CREATE_CUSTOM_ACTION', payload: 1 }
}

// @dts-jest:group with optional payload
{
  const withOptionalPayload = createCustomAction(
    'CREATE_CUSTOM_ACTION',
    (id?: number) => ({ payload: id })
  );
  // @dts-jest:pass:snap -> { type: "CREATE_CUSTOM_ACTION"; payload: number | undefined; }
  withOptionalPayload(); // => { type: 'CREATE_CUSTOM_ACTION' }
  // @dts-jest:pass:snap -> { type: "CREATE_CUSTOM_ACTION"; payload: number | undefined; }
  withOptionalPayload(1); // => { type: 'CREATE_CUSTOM_ACTION', payload: 1 }
}

// @dts-jest:group with meta
{
  const withMeta = createCustomAction(
    'CREATE_CUSTOM_ACTION',
    (token: string) => ({ meta: token })
  );
  // @dts-jest:pass:snap -> { type: "CREATE_CUSTOM_ACTION"; meta: string; }
  withMeta('token'); // => { type: 'CREATE_CUSTOM_ACTION', meta: 'token' }
}

// @dts-jest:group with payload and meta
{
  const withPayloadAndMeta = createCustomAction(
    'CREATE_CUSTOM_ACTION',
    (message: string, scope: string) => ({
      payload: message,
      meta: scope,
    })
  );
  // @dts-jest:pass:snap -> { type: "CREATE_CUSTOM_ACTION"; payload: string; meta: string; }
  withPayloadAndMeta('Hello!', 'info'); // => { type: 'CREATE_CUSTOM_ACTION', payload: 'Hello!', meta: 'info' }
}
