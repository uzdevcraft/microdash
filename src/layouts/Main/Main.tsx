import { useEffect } from 'react';
import { storage } from '@/core/services';
import { Logo } from '@/layouts/Aspects/Logo';
import { Mode } from '@/layouts/Aspects/Mode';
import { useDisclosure } from '@mantine/hooks';
import { useProfile } from '@/modules/user/hooks';
import { useContext } from '@/modules/auth/context';
import { Outlet, useNavigate } from 'react-router-dom';
import { Navigation } from '@/layouts/Aspects/Navigation';
import { IconChevronRight, IconLogin } from '@tabler/icons-react';
import {
  AppShell,
  Avatar,
  Box,
  Burger,
  Group,
  Text,
  Tooltip,
  UnstyledButton,
  ActionIcon
} from '@mantine/core';

import classes from './Main.module.scss';

const NAVBAR_WIDTH = 248;
const HEADER_HEIGHT = 52;

const Main = () => {
  const { user } = useProfile();
  const navigate = useNavigate();
  const { state } = useContext();
  const token = storage.local.get('accessToken');
  const [sidebarOpened, { toggle }] = useDisclosure(storage.local.get('sidebarOpened') ?? true);

  useEffect(() => {
    storage.local.set('sidebarOpened', sidebarOpened);
  }, [sidebarOpened]);

  const handleToggle = () => toggle();

  const goToProfile = () => {
    navigate(state && token ? '/user' : '/auth');
  };

  return (
    <AppShell
      layout="alt"
      padding={0}
      withBorder={false}
      transitionDuration={200}
      header={{ height: HEADER_HEIGHT }}
      navbar={{
        width: NAVBAR_WIDTH,
        breakpoint: 'sm',
        collapsed: { desktop: !sidebarOpened, mobile: !sidebarOpened }
      }}
      classNames={{ root: classes.shell }}
    >
      <AppShell.Navbar className={classes.navbar} p={0}>
        <AppShell.Section className={classes.navbarBrand}>
          <Logo />
        </AppShell.Section>

        <AppShell.Section grow className={classes.navbarNav}>
          <Navigation />
        </AppShell.Section>

        <AppShell.Section className={classes.navbarFooter}>
          <UnstyledButton className={classes.profileBtn} onClick={goToProfile} w="100%">
            <Group gap="sm" wrap="nowrap" justify="space-between">
              <Group gap="sm" wrap="nowrap" style={{ minWidth: 0, flex: 1 }}>
                <Avatar src={user?.avatar} radius="xl" size={32}>
                  {user?.userName?.charAt(0).toUpperCase() ?? '?'}
                </Avatar>

                <Box style={{ minWidth: 0, flex: 1 }}>
                  <Text size="sm" fw={600} lineClamp={1}>
                    {user?.userName || 'Sign in'}
                  </Text>
                  <Text size="xs" c="dimmed" lineClamp={1}>
                    {token ? 'Account settings' : 'Access workspace'}
                  </Text>
                </Box>
              </Group>

              <IconChevronRight size={15} stroke={1.75} className={classes.profileChevron} />
            </Group>
          </UnstyledButton>
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Header className={classes.header}>
        <div className={classes.headerInner}>
          <Group className={classes.headerStart} gap="sm" wrap="nowrap">
            <Burger opened={sidebarOpened} onClick={handleToggle} size="sm" aria-label="Toggle navigation" />
          </Group>

          <Group className={classes.headerEnd} gap="xs" wrap="nowrap">
            <Mode />
            {!token && (
              <Tooltip label="Sign in">
                <ActionIcon variant="subtle" size="lg" onClick={() => navigate('/auth')} aria-label="Sign in">
                  <IconLogin size={18} stroke={1.75} />
                </ActionIcon>
              </Tooltip>
            )}
          </Group>
        </div>
      </AppShell.Header>

      <AppShell.Main className={classes.main}>
        <div className={classes.mainInner}>
          <Outlet />
        </div>
      </AppShell.Main>
    </AppShell>
  );
};

export default Main;
