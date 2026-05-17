import React from 'react';
import { toast } from 'sonner';
import { keepOptions } from '@/helpers';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { type UseFormReturn } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm } from 'react-hook-form';

import * as yup from 'yup';
import * as Api from '../api';
import * as Types from '../types';
import * as Mappers from '../mappers';

interface FormValues extends Types.IForm.Register {}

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

const RegisterForm: React.FC<IProps> = ({ children, onError, onSettled, onSuccess, className }) => {
  const navigate = useNavigate();

  const mutation = useMutation<Types.IApi.Token.Response, string, FormValues>({
    mutationFn: async values => {
      const { data } = await Api.Register({ values });
      return Mappers.Token(data);
    }
  });

  const validationSchema = yup
    .object({
      userName: yup
        .string()
        .required('Required field')
        .min(3, 'Must be at least 4 characters')
        .max(30, 'Must be at most 12 characters')
        .matches(/^[a-z0-9._]+$/, 'Only lowercase letters, numbers, dot and underscore are allowed'),
      email: yup.string().email().required('Required field'),
      password: yup
        .string()
        .required('Required field')
        .min(6, 'Must be at least 8 characters')
        .matches(/[0-9]/, 'Includes number')
        .matches(/[a-z]/, 'Includes lowercase letter')
        .matches(/[A-Z]/, 'Includes uppercase letter')
        .matches(/[$&+,:;=?@#|'<>.^*()%!-]/, 'Includes special symbol'),

      confirmPassword: yup
        .string()
        .required('Required field')
        .oneOf([yup.ref('password')], 'Passwords do not match')
    })
    .required();

  const form = useForm<FormValues>({
    defaultValues: {
      userName: '',
      password: '',
      email: '',
      confirmPassword: ''
    },
    mode: 'onChange',
    resolver: yupResolver(validationSchema)
  });

  const onSubmit = form.handleSubmit(values => {
    mutation.mutate(values, {
      onSuccess: data => {
        navigate('/auth');
        toast.success('Successfully registered');

        onSuccess?.(data);
      },
      onError: error => {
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

export default RegisterForm;
