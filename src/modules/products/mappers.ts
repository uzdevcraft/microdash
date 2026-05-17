import { get } from 'radash';

import type * as Types from './types';

export const Products = (src?: any): Array<Types.IEntity.Product> => {
  return !Array.isArray(src) ? [] : src.map(item => Product(item));
};

export const Product = (src?: Types.IEntity.Product): Types.IEntity.Product => ({
  id: get(src, 'id', 0),
  name: get(src, 'name', ''),
  price: get(src, 'price', ''),
  image: get(src, 'image', ''),
  rating: get(src, 'rating', ''),
  category: get(src, 'category', ''),
  stockCount: get(src, 'stock_count', 0)
});
