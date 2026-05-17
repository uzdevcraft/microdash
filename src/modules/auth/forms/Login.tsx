import React from 'react';
import { toast } from 'sonner';
import { storage } from '@/core/services';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { type UseFormReturn } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm } from 'react-hook-form';
import { createFakeToken, keepOptions } from '@/helpers';

import config from '@/config';
import CryptoJS from 'crypto-js';

import * as yup from 'yup';
import * as Api from '../api';
import * as Types from '../types';
import * as Context from '../context';
import * as Mappers from '../mappers';

interface FormValues extends Types.IForm.Login {}

interface IChildren extends UseFormReturn<FormValues> {
  isLoading?: boolean;
}

interface IProps {
  children: (props: IChildren) => React.ReactNode;
  className?: string;
  onError?: (error: string) => void;
  onSettled?: () => void;
  onSuccess?: (value: Types.IApi.Token.Response) => void;
}

const LoginForm: React.FC<IProps> = ({ children, onError, onSettled, onSuccess, className }) => {
  const { methods } = Context.useContext();
  const navigate = useNavigate();

  const mutation = useMutation<Types.IApi.Token.Response, string, FormValues>({
    mutationFn: async values => {
      const { data } = await Api.Login({ values });

      const user = data?.[0];
      storage.local.set('userId', user?.id);

      if (!user) throw 'User not found';

      const hashedInput = CryptoJS.SHA256(values.password).toString();

      if (!user) {
        throw new Error('USER_NOT_FOUND');
      }

      if (hashedInput !== user.password) {
        throw new Error('PASSWORD_INCORRECT');
      }

      const token = createFakeToken(user);

      return Mappers.Token({
        access: token,
        refresh: ''
      });
    }
  });

  const validationSchema = yup
    .object({
      userName: yup.string().trim().required('Required field'),
      password: yup.string().required('Required field')
    })
    .required();

  const form = useForm<FormValues>({
    defaultValues: {
      userName: '',
      password: ''
    },
    mode: 'onChange',
    resolver: yupResolver(validationSchema)
  });

  const onSubmit = form.handleSubmit(values => {
    mutation.mutate(values, {
      onSuccess: data => {
        storage.local.set(config.api.accessTokenKey, data.access);

        methods.setIsAuthenticated(true);
        methods.setAccessToken(data.access);

        navigate('/');
        toast.success('You have successfully logged in');

        onSuccess?.(data);
      },
      onError: (error: any) => {
        const message = error?.response?.data?.message || error?.message || '';

        if (message === 'USER_NOT_FOUND' || error?.status === 404) {
          toast.error('Please register before logging in');
        } else if (message === 'PASSWORD_INCORRECT') {
          toast.error('Password incorrect');
        } else {
          toast.error('Password or username incorrect');
        }
        console.error(error);
        onError?.(String(error));
      },
      onSettled: () => {
        form.reset({ ...form.getValues() }, { ...keepOptions });
        onSettled?.();
      }
    });
  });

  return (
    <FormProvider {...form}>
      <form className={className} onSubmit={onSubmit} id="save">
        {children({ ...form, isLoading: mutation.isPending })}
      </form>
    </FormProvider>
  );
};

export default LoginForm;
