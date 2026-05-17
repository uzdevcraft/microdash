import { get } from 'radash';

import type * as Types from './types';

export const Profile = (_?: Types.IApi.Profile.Response): Types.IEntity.Profile => ({});

export const Token = (item?: any): Types.IApi.Token.Response => ({
  access: get(item, 'access'),
  refresh: get(item, 'refresh')
});
