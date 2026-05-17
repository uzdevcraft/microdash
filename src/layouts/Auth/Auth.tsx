import { Outlet } from 'react-router-dom';

import classes from './Auth.module.scss';

const Auth = () => {
  return (
    <div className={classes.content}>
      <Outlet />
    </div>
  );
};

export default Auth;
