import { AreaChart } from '@mantine/charts';
import { IconAlertTriangle, IconCheck } from '@tabler/icons-react';
import { Box, Text, Title, SimpleGrid, Paper, Badge, Group, ThemeIcon, RingProgress } from '@mantine/core';

const cpuData = [
  { time: '00:00', cpu: 45 },
  { time: '04:00', cpu: 52 },
  { time: '08:00', cpu: 78 },
  { time: '12:00', cpu: 65 },
  { time: '16:00', cpu: 88 },
  { time: '20:00', cpu: 55 },
  { time: '24:00', cpu: 42 }
];

const services = [
  { name: 'API Server', status: 'healthy', uptime: '99.99%' },
  { name: 'Database', status: 'healthy', uptime: '99.95%' },
  { name: 'Cache Server', status: 'warning', uptime: '98.50%' },
  { name: 'CDN', status: 'healthy', uptime: '99.99%' },
  { name: 'Worker Queue', status: 'healthy', uptime: '99.90%' }
];

const Monitoring = () => {
  return (
    <Box>
      <Box mb="xl">
        <Title order={2} mb={4}>
          Monitoring
        </Title>
        <Text c="dimmed" size="sm">
          Real-time system monitoring and health checks.
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md" mb="xl">
        <Paper p="lg" radius="lg" className="dashboard-card">
          <Group justify="space-between">
            <Box>
              <Text size="sm" c="dimmed">
                CPU Usage
              </Text>
              <Text size="xl" fw={700}>
                67%
              </Text>
            </Box>
            <RingProgress size={60} thickness={6} roundCaps sections={[{ value: 67, color: 'primary' }]} />
          </Group>
        </Paper>

        <Paper p="lg" radius="lg" className="dashboard-card">
          <Group justify="space-between">
            <Box>
              <Text size="sm" c="dimmed">
                Memory
              </Text>
              <Text size="xl" fw={700}>
                4.2 GB
              </Text>
            </Box>
            <RingProgress size={60} thickness={6} roundCaps sections={[{ value: 52, color: 'blue' }]} />
          </Group>
        </Paper>

        <Paper p="lg" radius="lg" className="dashboard-card">
          <Group justify="space-between">
            <Box>
              <Text size="sm" c="dimmed">
                Disk I/O
              </Text>
              <Text size="xl" fw={700}>
                234 MB/s
              </Text>
            </Box>
            <RingProgress size={60} thickness={6} roundCaps sections={[{ value: 34, color: 'grape' }]} />
          </Group>
        </Paper>

        <Paper p="lg" radius="lg" className="dashboard-card">
          <Group justify="space-between">
            <Box>
              <Text size="sm" c="dimmed">
                Network
              </Text>
              <Text size="xl" fw={700}>
                1.2 Gbps
              </Text>
            </Box>
            <RingProgress size={60} thickness={6} roundCaps sections={[{ value: 78, color: 'teal' }]} />
          </Group>
        </Paper>
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="md" mb="xl">
        <Paper p="md" radius="lg" className="dashboard-card">
          <Text size="lg" fw={600} mb="md">
            CPU Usage Over Time
          </Text>
          <AreaChart
            h={250}
            data={cpuData}
            dataKey="time"
            series={[{ name: 'cpu', color: 'primary.5' }]}
            curveType="monotone"
            gridAxis="xy"
          />
        </Paper>

        <Paper p="md" radius="lg" className="dashboard-card">
          <Text size="lg" fw={600} mb="md">
            Service Status
          </Text>
          {services.map(service => (
            <Group
              key={service.name}
              justify="space-between"
              py="sm"
              style={{ borderBottom: '1px solid hsl(var(--border))' }}
            >
              <Group gap="sm">
                <ThemeIcon
                  size="sm"
                  radius="xl"
                  color={service.status === 'healthy' ? 'teal' : 'yellow'}
                  variant="light"
                >
                  {service.status === 'healthy' ? <IconCheck size={12} /> : <IconAlertTriangle size={12} />}
                </ThemeIcon>
                <Text size="sm" fw={500}>
                  {service.name}
                </Text>
              </Group>
              <Group gap="md">
                <Badge color={service.status === 'healthy' ? 'teal' : 'yellow'} size="sm">
                  {service.status}
                </Badge>
                <Text size="sm" c="dimmed">
                  {service.uptime}
                </Text>
              </Group>
            </Group>
          ))}
        </Paper>
      </SimpleGrid>
    </Box>
  );
};

export default Monitoring;
