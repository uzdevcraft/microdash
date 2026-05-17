import { http } from '@/core/services';

import { type AxiosPromise } from 'axios';

import * as Types from './types';

export const Products = (): AxiosPromise<Types.IApi.Products.Response> => http.request.get('/api/v1/products');
