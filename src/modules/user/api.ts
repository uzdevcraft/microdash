import { http, storage } from '@/core/services';

import { type AxiosPromise } from 'axios';

import * as Types from './types';

export const User = (): AxiosPromise<Types.IApi.User.Response> =>
  http.request.get('/api/v1/user', {
    params: { id: storage.local.get('userId') }
  });

export const UpadatePersonal = ({
  values
}: {
  values: Types.IForm.UpdatePersonal;
}): AxiosPromise<Types.IApi.User.Response> => {
  const id = storage.local.get('userId');

  return http.request.put(`/api/v1/user/${id}`, {
    job: values.job,
    email: values.email,
    full_name: values.fullName,
    user_name: values.userName
  });
};

export const UpadatePassword = ({
  values
}: {
  values: Types.IForm.UpdatePassword;
}): AxiosPromise<Types.IApi.User.Response> => {
  const id = storage.local.get('userId');
  return http.request.put(`/api/v1/user/${id}`, { pasowrd: values.password });
};

export const UpadateLinks = ({
  values
}: {
  values: Types.IForm.UpdateLinks;
}): AxiosPromise<Types.IApi.User.Response> => {
  const id = storage.local.get('userId');

  return http.request.put(`/api/v1/user/${id}`, { social_links: values.socailLinks });
};
