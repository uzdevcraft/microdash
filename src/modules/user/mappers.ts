import { get } from 'radash';

import type * as Types from './types';

export const User = (src?: Types.IEntity.User): Types.IEntity.User => ({
  id: get(src, 'id', 0),
  job: get(src, 'job', ''),
  email: get(src, 'email', ''),
  avatar: get(src, 'avatar', ''),
  fullName: get(src, 'full_name', ''),
  userName: get(src, 'user_name', ''),
  password: get(src, 'password', '')
});
