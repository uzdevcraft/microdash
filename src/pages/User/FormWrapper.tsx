import { useEffect } from 'react';
import { storage } from '@/core/services';
import { useNavigate } from 'react-router-dom';
import { Space, Button, Stack } from '@mantine/core';

import * as AuthModules from '@/modules/auth';

import classes from './Login.module.scss';

type IProps = {
  type: 'personal' | 'password' | 'socail';
};

const FormWrapper = ({ type }: IProps) => {
  const navigate = useNavigate();

  return (
    <AuthModules.Forms.Login className={classes.form}>
      {({ isLoading }) => {
        return (
          <>
            <Button fullWidth size="md" disabled={isLoading} type="submit" variant="primary">
              Submit
            </Button>
          </>
        );
      }}
    </AuthModules.Forms.Login>
  );
};

export default FormWrapper;
