import queryString from 'query-string';
import MainLayout from '@/layouts/Main';
import { NotFound } from '@/pages/NotFound';
import { type RouteObject } from 'react-router-dom';
import { QueryParamProvider } from 'use-query-params';
import { ReactRouter6Adapter } from 'use-query-params/adapters/react-router-6';

import { Auth } from '@/layouts/Auth';

import * as AuthModule from '@/modules/auth';

import * as AuthPages from '@/pages/Auth';

const getRoutesData = (): RouteObject[] => [
  {
    path: '/auth',
    element: (
      <QueryParamProvider
        adapter={ReactRouter6Adapter}
        options={{
          searchStringToObject: queryString.parse,
          objectToSearchString: queryString.stringify
        }}
      >
        <AuthModule.Containers.Auth>
          <Auth />
        </AuthModule.Containers.Auth>
      </QueryParamProvider>
    ),
    children: [
      {
        index: true,
        element: <AuthPages.Login />
      },
      {
        path: '/auth/register',
        element: <AuthPages.Register />
      }
    ]
  },

  {
    element: <MainLayout />,
    children: [
      {
        index: true,
        async lazy() {
          const { Home } = await import('@/pages/Home');

          return { Component: Home };
        }
      }
    ]
  },
  {
    element: (
      <QueryParamProvider adapter={ReactRouter6Adapter}>
        <MainLayout />
      </QueryParamProvider>
    ),
    children: [
      {
        path: '/analitics',
        async lazy() {
          const { Analytics } = await import('@/pages/Analytics');

          return { Component: Analytics };
        }
      },
      {
        path: '/sales',
        async lazy() {
          const { Sales } = await import('@/pages/Sales');

          return { Component: Sales };
        }
      },
      {
        path: '/commerce',
        async lazy() {
          const { Commerce } = await import('@/pages/Commerce');

          return { Component: Commerce };
        }
      },
      {
        path: '/management',
        async lazy() {
          const { Management } = await import('@/pages/Management');

          return { Component: Management };
        }
      },
      {
        path: '/chart-boxes',
        async lazy() {
          const { ChartBoxes } = await import('@/pages/ChartBoxes');

          return { Component: ChartBoxes };
        }
      },
      {
        path: '/chart-boxes-2',
        async lazy() {
          const { ChartBoxes2 } = await import('@/pages/ChartBoxes2');

          return { Component: ChartBoxes2 };
        }
      },
      {
        path: '/products',
        async lazy() {
          const { Products } = await import('@/pages/Products');

          return { Component: Products };
        }
      },
      {
        path: '/statistics',
        async lazy() {
          const { Statistics } = await import('@/pages/Statistics');

          return { Component: Statistics };
        }
      },
      {
        path: '/monitoring',
        async lazy() {
          const { Monitoring } = await import('@/pages/Monitoring');

          return { Component: Monitoring };
        }
      },
      {
        path: '/user',
        async lazy() {
          const { User } = await import('@/pages/User');

          return { Component: User };
        }
      }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
];

export default getRoutesData;
