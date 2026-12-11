import { createAction } from './create-action';
import { createCustomAction } from './create-custom-action';
import { createAsyncAction } from './create-async-action';
import { createAction as deprecatedCreateAction } from './deprecated/create-action';
import { createCustomAction as deprecatedCreateCustomAction } from './deprecated/create-custom-action';
import { createStandardAction as deprecatedCreateStandardAction } from './deprecated/create-standard-action';

describe('action creator metadata', () => {
  describe('createAction', () => {
    it('exposes "type" property matching created action type', () => {
      const empty = createAction('EMPTY')();
      const withPayload = createAction('WITH_PAYLOAD')<number>();
      const withPayloadMeta = createAction('WITH_PAYLOAD_META')<
        number,
        string
      >();

      expect(empty.type).toBe('EMPTY');
      expect(withPayload.type).toBe('WITH_PAYLOAD');
      expect(withPayloadMeta.type).toBe('WITH_PAYLOAD_META');

      expect(empty.type).toBe(empty().type);
      expect(withPayload.type).toBe(withPayload(1).type);
      expect(withPayloadMeta.type).toBe(withPayloadMeta(1, 'meta').type);
    });

    it('match() returns true for matching actions and false otherwise', () => {
      const increment = createAction('INCREMENT')();
      const add = createAction('ADD')<number>();
      const actionWithExtras = { type: 'ADD', payload: 1, meta: 'extra' };

      expect(increment.match(increment())).toBe(true);
      expect(increment.match(add(1))).toBe(false);
      expect(add.match(add(1))).toBe(true);
      expect(add.match({ type: 'ADD' })).toBe(true);
      expect(add.match(actionWithExtras)).toBe(true);
      expect(add.match({ type: 'OTHER_ACTION' })).toBe(false);
    });

    it('match() is safe for empty objects and nullish values', () => {
      const increment = createAction('INCREMENT')();

      expect(increment.match({} as any)).toBe(false);
      expect(increment.match(null as any)).toBe(false);
      expect(increment.match(undefined as any)).toBe(false);
    });
  });

  describe('createCustomAction', () => {
    it('exposes metadata on custom action creators', () => {
      const createUser = createCustomAction(
        'CREATE_USER',
        (id: number, name: string) => ({ payload: { id, name } })
      );

      expect(createUser.type).toBe('CREATE_USER');
      expect(createUser.type).toBe(createUser(1, 'Piotr').type);
      expect(createUser.match(createUser(1, 'Piotr'))).toBe(true);
      expect(createUser.match({ type: 'CREATE_USER' })).toBe(true);
      expect(createUser.match({ type: 'OTHER_ACTION' })).toBe(false);
      expect(createUser.match({} as any)).toBe(false);
      expect(createUser.match(null as any)).toBe(false);
    });

    it('supports symbol action types', () => {
      const type = Symbol('CREATE_USER');
      const createUser = createCustomAction(type as any);

      expect(createUser.type).toBe(type);
      expect(createUser().type).toBe(type);
      expect(createUser.match(createUser())).toBe(true);
      expect(createUser.match({ type } as any)).toBe(true);
      expect(createUser.match({ type: 'OTHER_ACTION' } as any)).toBe(false);
    });
  });

  describe('createAsyncAction', () => {
    type User = { firstName: string; lastName: string };

    it('exposes metadata on request/success/failure/cancel', () => {
      const fetchUsers = createAsyncAction(
        'FETCH_USERS_REQUEST',
        'FETCH_USERS_SUCCESS',
        'FETCH_USERS_FAILURE',
        'FETCH_USERS_CANCEL'
      )<undefined, User[], Error, string>();

      expect(fetchUsers.request.type).toBe('FETCH_USERS_REQUEST');
      expect(fetchUsers.success.type).toBe('FETCH_USERS_SUCCESS');
      expect(fetchUsers.failure.type).toBe('FETCH_USERS_FAILURE');
      expect(fetchUsers.cancel.type).toBe('FETCH_USERS_CANCEL');

      expect(fetchUsers.request.match(fetchUsers.request())).toBe(true);
      expect(fetchUsers.success.match(fetchUsers.success([]))).toBe(true);
      expect(fetchUsers.failure.match(fetchUsers.failure(Error('x')))).toBe(
        true
      );
      expect(fetchUsers.cancel.match(fetchUsers.cancel('reason'))).toBe(true);

      expect(fetchUsers.request.match(fetchUsers.success([]))).toBe(false);
      expect(fetchUsers.cancel.match(fetchUsers.request())).toBe(false);
      expect(fetchUsers.success.match(null as any)).toBe(false);
    });

    it('exposes metadata on mappers-based creators', () => {
      const fetchUserMappers = createAsyncAction(
        'FETCH_USER_REQUEST',
        [
          'FETCH_USER_SUCCESS',
          ({ firstName, lastName }: User) => `${firstName} ${lastName}`,
        ],
        [
          'FETCH_USER_FAILURE',
          (error: Error, meta: number) => error,
          (error: Error, meta: number) => meta,
        ]
      )();

      expect(fetchUserMappers.request.type).toBe('FETCH_USER_REQUEST');
      expect(fetchUserMappers.success.type).toBe('FETCH_USER_SUCCESS');
      expect(fetchUserMappers.failure.type).toBe('FETCH_USER_FAILURE');

      expect(
        fetchUserMappers.success.match(
          fetchUserMappers.success({ firstName: 'Piotr', lastName: 'Witek' })
        )
      ).toBe(true);
      expect(fetchUserMappers.success.match({ type: 'OTHER_ACTION' })).toBe(
        false
      );
    });
  });

  describe('deprecated action creators', () => {
    it('exposes metadata', () => {
      const standard = deprecatedCreateStandardAction('STANDARD')<number>();
      expect(standard.type).toBe('STANDARD');
      expect(standard.type).toBe(standard(1).type);
      expect(standard.match(standard(1))).toBe(true);
      expect(standard.match({ type: 'STANDARD' })).toBe(true);
      expect(standard.match({ type: 'OTHER_ACTION' })).toBe(false);

      const action = deprecatedCreateAction('DEPRECATED_ACTION');
      expect(action.type).toBe('DEPRECATED_ACTION');
      expect(action.match(action())).toBe(true);
      expect(action.match(null as any)).toBe(false);

      const custom = deprecatedCreateCustomAction(
        'DEPRECATED_CUSTOM',
        type => (id: number) => ({ type, payload: id })
      );
      expect(custom.type).toBe('DEPRECATED_CUSTOM');
      expect(custom.type).toBe(custom(1).type);
      expect(custom.match(custom(1))).toBe(true);
      expect(custom.match({ type: 'OTHER_ACTION' })).toBe(false);

      const mapped = deprecatedCreateStandardAction('MAPPED').map(
        (payload: number) => ({ payload })
      );
      expect(mapped.type).toBe('MAPPED');
      expect(mapped.match(mapped(1))).toBe(true);
      expect(mapped.match({ type: 'OTHER_ACTION' })).toBe(false);
    });
  });
});
