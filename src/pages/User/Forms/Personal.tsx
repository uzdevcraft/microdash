import { SimpleGrid, Space } from '@mantine/core';
import { useProfile } from '@/modules/user/hooks';
import { IconBriefcase, IconMail, IconUser } from '@tabler/icons-react';

import * as Fields from '@/containers/Fields';

import classes from '../User.module.scss';

const PersonalForm = () => {
  const { user } = useProfile();

  return (
    <SimpleGrid cols={2} className={classes.formGrid}>
      <Fields.Text
        name="userName"
        label="User Name"
        placeholder="john"
        defaultValue={user?.userName}
        leftSection={<IconUser size={16} />}
      />

      <Space h={20} />

      <Fields.Text
        name="fullName"
        label="Full Name"
        placeholder="john"
        defaultValue={user?.fullName}
        leftSection={<IconUser size={16} />}
      />

      <Space h={20} />

      <Fields.Text name="email" label="Email" defaultValue={user?.email} leftSection={<IconMail size={16} />} />

      <Space h={20} />

      <Fields.Text name="job" label="Job" defaultValue={user?.job} leftSection={<IconBriefcase size={16} />} />
    </SimpleGrid>
  );
};

export default PersonalForm;
