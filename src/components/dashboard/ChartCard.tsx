import { Paper, Text, Box } from '@mantine/core';
import { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function ChartCard({ title, subtitle, children }: ChartCardProps) {
  return (
    <Paper p="md" radius="lg" className="dashboard-card">
      <Box mb="md">
        <Text size="lg" fw={600}>
          {title}
        </Text>
        {subtitle && (
          <Text size="sm" c="dimmed">
            {subtitle}
          </Text>
        )}
      </Box>
      {children}
    </Paper>
  );
}
