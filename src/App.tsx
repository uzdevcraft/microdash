import { useMemo } from 'react';
import { Toaster } from 'sonner';
import { MantineProvider } from '@mantine/core';
import { theme } from '@/assets/styles/theme/mantine-theme';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import getRoutesData from './router';

const App = () => {
  const routes = getRoutesData();

  const router = useMemo(() => {
    return createBrowserRouter(routes);
  }, [routes]);

  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <Toaster richColors position="top-center" />
      <RouterProvider router={router} />
    </MantineProvider>
  );
};

export default App;
