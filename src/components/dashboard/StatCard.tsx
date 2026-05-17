import { Paper, Group, Text, ThemeIcon, Box } from '@mantine/core';
import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    label: string;
  };
  color?: string;
}

export function StatCard({ title, value, icon, trend, color = 'primary' }: StatCardProps) {
  return (
    <Paper p="md" radius="lg" className="dashboard-card">
      <Group justify="space-between" align="flex-start">
        <Box>
          <Text size="sm" c="dimmed" fw={500}>
            {title}
          </Text>
          <Text size="xl" fw={700} mt={4}>
            {value}
          </Text>
          {trend && (
            <Text size="xs" c={trend.value >= 0 ? 'teal' : 'red'} mt={4}>
              {trend.value >= 0 ? '+' : ''}
              {trend.value}% {trend.label}
            </Text>
          )}
        </Box>
        <ThemeIcon size="lg" radius="md" variant="light" color={color}>
          {icon}
        </ThemeIcon>
      </Group>
    </Paper>
  );
}
