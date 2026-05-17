import { useEffect } from 'react';
import { storage } from '@/core/services';
import { NavLink, useNavigate } from 'react-router-dom';
import { Space, Button, Title, Text, Center, Stack } from '@mantine/core';

import * as AuthModules from '@/modules/auth';
import * as Fields from '@/containers/Fields';

import classes from './Login.module.scss';

const Login = () => {
  const navigate = useNavigate();

  const token = storage.local.get('accessToken');

  useEffect(() => {
    if (token && token.length > 3) navigate('/');
  }, [token]);

  return (
    <div className={classes.wrapper}>
      <Title order={2}>Login</Title>

      <Space h={25} />

      <AuthModules.Forms.Login className={classes.form}>
        {({ isLoading }) => {
          return (
            <>
              <Fields.Text placeholder="john" label="User Name" withAsterisk size="sm" name="userName" />

              <Space h={20} />

              <Stack gap={4}>
                <Fields.Password placeholder="Password" label="Password" withAsterisk size="sm" name="password" />
                <NavLink to="/auth/register" className={classes.forgot_pass}>
                  Forgot Password
                </NavLink>
              </Stack>

              <Space h={30} />

              <Button fullWidth size="md" disabled={isLoading} type="submit" variant="primary">
                Submit
              </Button>

              <Space h={20} />

              <Center className={classes.bottom_part}>
                <Text className={classes.link}>Don't have an account?</Text>
                <NavLink to="/auth/register" className={classes.formLink}>
                  Sign Up
                </NavLink>
              </Center>
            </>
          );
        }}
      </AuthModules.Forms.Login>
    </div>
  );
};

export default Login;

// john123456
