import { useQuery } from '@tanstack/react-query';

import * as Api from '../api';
import * as Types from '../types';
import * as Mappers from '../mappers';

interface IProps {
  enabled?: boolean;
}

const useProducts = ({ enabled = true }: IProps = {}) => {
  const { data, ...args } = useQuery<Array<Types.IEntity.Product>, Error>({
    queryKey: ['products'],
    queryFn: async () => {
      const { data } = await Api.Products();
      return Mappers.Products(data);
    },
    enabled
  });

  return { ...args, products: data };
};

export default useProducts;
