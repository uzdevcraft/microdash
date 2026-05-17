import { Context } from '@/modules/auth';
import { storage } from '@/core/services';
import { useQuery } from '@tanstack/react-query';

import config from '@/config';

import * as Api from '../api';
import * as Types from '../types';
import * as Mappers from '../mappers';

interface IProps {
  enabled?: boolean;
}

const useProfile = ({ enabled = true }: IProps = {}) => {
  const { state, methods } = Context.useContext();

  const { data, ...args } = useQuery<Types.IEntity.User, Error>({
    queryKey: ['user'],
    queryFn: async () => {
      try {
        const { data } = await Api.User();

        const user = Array.isArray(data) && state.isAuthenticated ? data[0] : data;

        return Mappers.User(user);
      } catch (err: any) {
        if (err?.response?.status === 401) {
          methods.setIsAuthenticated(false);
          storage.local.remove(config.api.accessTokenKey);
        }

        throw err;
      }
    },
    enabled
  });

  return { ...args, user: data };
};

export default useProfile;
