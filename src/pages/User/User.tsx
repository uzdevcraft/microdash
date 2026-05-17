import { useEffect } from 'react';
import { storage } from '@/core/services';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '@/modules/user/hooks';
import {
  Box,
  Text,
  Title,
  Paper,
  TextInput,
  PasswordInput,
  Button,
  Stack,
  SimpleGrid,
  Tabs,
  Avatar,
  ActionIcon
} from '@mantine/core';
import { IconUser, IconMail, IconBrandGithub, IconCamera, IconBrandLinkedin, IconBriefcase } from '@tabler/icons-react';

import cx from 'clsx';
import classes from './User.module.scss';

const User = () => {
  const { user } = useProfile();
  const navigate = useNavigate();

  useEffect(() => {
    const userId = storage.local.get('userId');

    if (!user?.userName && !userId) {
      storage.local.remove('accessToken');
      navigate('/auth');
    }
  }, [user]);

  return (
    <Box className={classes.wrapper}>
      <Box className={classes.header}>
        <Title order={2}>Profile</Title>
        <Text c="dimmed" size="sm">
          Manage your personal information.
        </Text>
      </Box>

      <div className={classes.layout}>
        {/* Sidebar */}
        <Paper className={cx(classes.card, classes.profileCard)}>
          <div className={classes.avatarBox}>
            <Avatar src={user?.avatar} size={100} radius="xl">
              {user?.userName?.charAt(0).toUpperCase() || 'U'}
            </Avatar>

            {/* <ActionIcon className={classes.cameraBtn} radius="xl"> <IconCamera size={14} /> </ActionIcon> */}
          </div>

          <Text className={classes.userName}>{user?.userName ? user?.userName : 'Unknown'}</Text>
          <Text size="sm" c="dimmed">
            {user ? 'Administrator' : 'Unknown'}
          </Text>
        </Paper>

        {/* Content */}
        <Paper className={classes.card}>
          <Tabs defaultValue="personal">
            <Tabs.List className={classes.tabs}>
              <Tabs.Tab value="personal">Personal Info</Tabs.Tab>
              <Tabs.Tab value="password">Password</Tabs.Tab>
              <Tabs.Tab value="social">Social Links</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="personal">
              <SimpleGrid cols={2} className={classes.formGrid}>
                <TextInput label="User Name" value={user?.userName} leftSection={<IconUser size={16} />} />
                <TextInput label="Full Name" value={user?.fullName} leftSection={<IconUser size={16} />} />
                <TextInput label="Email" value={user?.email} leftSection={<IconMail size={16} />} />
                <TextInput label="Job" value={user?.job} leftSection={<IconBriefcase size={16} />} />
              </SimpleGrid>

              <Button className={classes.primaryBtn}>Save Changes</Button>
            </Tabs.Panel>

            <Tabs.Panel value="password">
              <Stack className={classes.formStack}>
                <PasswordInput label="Current Password" placeholder="************" />
                <PasswordInput label="New Password" placeholder="************" />
                <PasswordInput label="Confirm Password" placeholder="************" />
                <Button className={classes.primaryBtn}>Update Password</Button>
              </Stack>
            </Tabs.Panel>

            <Tabs.Panel value="social">
              <Stack className={classes.formStack}>
                <TextInput label="LinkedIn" leftSection={<IconBrandLinkedin size={16} />} />
                <TextInput label="GitHub" leftSection={<IconBrandGithub size={16} />} />
                <Button className={classes.primaryBtn}>Save Links</Button>
              </Stack>
            </Tabs.Panel>
          </Tabs>
        </Paper>
      </div>
    </Box>
  );
};

export default User;
