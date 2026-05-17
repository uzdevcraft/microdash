import { useEffect } from 'react';
import { storage } from '@/core/services';
import { IconAt } from '@tabler/icons-react';
import { NavLink, useNavigate } from 'react-router-dom';

import { Button, Center, Text, Title, Grid, Space } from '@mantine/core';

import * as AuthModules from '@/modules/auth';
import * as Fields from '@/containers/Fields';

import classes from './Register.module.scss';

const Register = () => {
  const navigate = useNavigate();
  const token = storage.local.get('accessToken');

  useEffect(() => {
    if (token && token.length > 3) navigate('/');
  }, [token, navigate]);

  return (
    <div className={classes.wrapper}>
      <Title order={2}>Register</Title>

      <Space h={25} />

      <AuthModules.Forms.Register className={classes.form}>
        {({ isLoading }) => {
          return (
            <>
              <Grid gutter="md">
                {/* Username */}
                <Grid.Col span={{ base: 12, md: 6 }}>
                  <Fields.Text placeholder="john" label="User Name" withAsterisk size="sm" name="userName" />
                </Grid.Col>

                {/* Email */}
                <Grid.Col span={{ base: 12, md: 6 }}>
                  <Fields.Text
                    size="sm"
                    name="email"
                    withAsterisk
                    label="Email"
                    placeholder="john@example.com"
                    rightSection={<IconAt size={18} />}
                  />
                </Grid.Col>

                {/* Password */}
                <Grid.Col span={{ base: 12, md: 6 }}>
                  <Fields.PasswordStrength name="password" rules={{ required: 'Password is required' }} />
                </Grid.Col>

                {/* Confirm password */}
                <Grid.Col span={{ base: 12, md: 6 }}>
                  <Fields.Password
                    size="sm"
                    withAsterisk
                    name="confirmPassword"
                    label="Confirm Password"
                    placeholder="Confirm Password"
                  />
                </Grid.Col>
              </Grid>

              <Space h={15} />

              {/* Submit */}
              <Button mt="xl" fullWidth size="md" disabled={isLoading} type="submit" variant="primary">
                Submit
              </Button>

              {/* Bottom link */}
              <Center mt="md" className={classes.bottom_part}>
                <Text className={classes.link}>Already have an account?</Text>
                <NavLink to="/auth" className={classes.formLink}>
                  Sign In
                </NavLink>
              </Center>
            </>
          );
        }}
      </AuthModules.Forms.Register>
    </div>
  );
};

export default Register;
