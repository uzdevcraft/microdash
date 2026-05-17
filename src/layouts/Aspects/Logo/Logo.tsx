import { memo } from 'react';
import { Text } from '@mantine/core';
import { useNavigate } from 'react-router-dom';

import styles from './Logo.module.scss';

const Logo = () => {
  const navigate = useNavigate();

  return (
    <Text className={styles.logo_title} onClick={() => navigate('/')}>
      MICRODASH
    </Text>
  );
};

export default memo(Logo);
