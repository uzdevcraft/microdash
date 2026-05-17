import { http } from '@/core/services';
import { type AxiosPromise } from 'axios';

import * as Types from './types';

/* REGISTER */
export const Register = async ({
  values
}: {
  values: Types.IForm.Register;
}): Promise<AxiosPromise<Types.IApi.Auth.Response>> => {
  return http.request.post('/api/v1/user', {
    job: '',
    avatar: null,
    full_name: '',
    social_links: [],
    email: values.email,
    user_name: values.userName,

    password: values.password
  });
};

/* LOGIN */
export const Login = async ({ values }: { values: Types.IForm.Login }): AxiosPromise<Types.IApi.Auth.Response> => {
  return http.request.get('/api/v1/user', {
    params: {
      user_name: values.userName,
      password: values.password
    }
  });
};
