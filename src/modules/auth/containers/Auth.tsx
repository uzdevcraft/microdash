import { type ReactNode } from 'react';
import { useContext } from '../context';
import { useProfile } from '@/modules/user/hooks';

import { Splash } from '@/components/Splash';

interface IProps {
  children: ReactNode;
}

const Auth = ({ children }: IProps) => {
  useProfile();

  const { state } = useContext();

  if (!state.isFetched) {
    // return <Splash />;
  }

  return children;
};

export default Auth;
