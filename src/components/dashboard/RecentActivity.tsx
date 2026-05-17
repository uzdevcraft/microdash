import { Paper, Text, Timeline, Box, ThemeIcon } from '@mantine/core';
import { IconCheck, IconPackage, IconUser, IconShoppingCart } from '@tabler/icons-react';

const activities = [
  {
    title: 'New order received',
    description: 'Order #12345 from John Doe',
    time: '2 min ago',
    icon: <IconShoppingCart size={14} />,
    color: 'primary',
  },
  {
    title: 'Product shipped',
    description: 'Order #12340 has been shipped',
    time: '15 min ago',
    icon: <IconPackage size={14} />,
    color: 'blue',
  },
  {
    title: 'New user registered',
    description: 'jane@example.com joined',
    time: '1 hour ago',
    icon: <IconUser size={14} />,
    color: 'grape',
  },
  {
    title: 'Payment confirmed',
    description: 'Payment for Order #12338',
    time: '3 hours ago',
    icon: <IconCheck size={14} />,
    color: 'teal',
  },
];

export function RecentActivity() {
  return (
    <Paper p="md" radius="lg" className="dashboard-card">
      <Text size="lg" fw={600} mb="md">
        Recent Activity
      </Text>
      <Timeline active={-1} bulletSize={28} lineWidth={2}>
        {activities.map((activity, index) => (
          <Timeline.Item
            key={index}
            bullet={
              <ThemeIcon size={28} radius="xl" color={activity.color}>
                {activity.icon}
              </ThemeIcon>
            }
          >
            <Box>
              <Text size="sm" fw={500}>
                {activity.title}
              </Text>
              <Text size="xs" c="dimmed">
                {activity.description}
              </Text>
              <Text size="xs" c="dimmed" mt={4}>
                {activity.time}
              </Text>
            </Box>
          </Timeline.Item>
        ))}
      </Timeline>
    </Paper>
  );
}
