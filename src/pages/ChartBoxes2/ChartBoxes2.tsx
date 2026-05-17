import { AreaChart, CompositeChart } from '@mantine/charts';
import { Box, Text, Title, SimpleGrid, Paper, Group, Progress, RingProgress } from '@mantine/core';

const ChartBoxes2 = () => {
  return (
    <Box>
      <Box mb="xl">
        <Title order={2} mb={4}>
          Chart Boxes 2
        </Title>
        <Text c="dimmed" size="sm">
          More advanced chart widget variations.
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md" mb="xl">
        <Paper p="lg" radius="lg" className="dashboard-card">
          <Text size="xs" c="dimmed" mb="xs">
            Conversion Rate
          </Text>
          <Group justify="space-between" align="flex-end">
            <Box>
              <Text size="xl" fw={700}>
                3.24%
              </Text>
              <Text size="xs" c="teal">
                +0.5% from last week
              </Text>
            </Box>
            <RingProgress size={60} thickness={6} roundCaps sections={[{ value: 32, color: 'primary' }]} />
          </Group>
        </Paper>

        <Paper p="lg" radius="lg" className="dashboard-card">
          <Text size="xs" c="dimmed" mb="xs">
            Bounce Rate
          </Text>
          <Group justify="space-between" align="flex-end">
            <Box>
              <Text size="xl" fw={700}>
                42.8%
              </Text>
              <Text size="xs" c="red">
                +2.1% from last week
              </Text>
            </Box>
            <RingProgress size={60} thickness={6} roundCaps sections={[{ value: 43, color: 'red' }]} />
          </Group>
        </Paper>

        <Paper p="lg" radius="lg" className="dashboard-card">
          <Text size="xs" c="dimmed" mb="xs">
            Session Duration
          </Text>
          <Group justify="space-between" align="flex-end">
            <Box>
              <Text size="xl" fw={700}>
                4m 32s
              </Text>
              <Text size="xs" c="teal">
                +12% from last week
              </Text>
            </Box>
            <RingProgress size={60} thickness={6} roundCaps sections={[{ value: 68, color: 'blue' }]} />
          </Group>
        </Paper>

        <Paper p="lg" radius="lg" className="dashboard-card">
          <Text size="xs" c="dimmed" mb="xs">
            Pages per Session
          </Text>
          <Group justify="space-between" align="flex-end">
            <Box>
              <Text size="xl" fw={700}>
                5.4
              </Text>
              <Text size="xs" c="teal">
                +0.8 from last week
              </Text>
            </Box>
            <RingProgress size={60} thickness={6} roundCaps sections={[{ value: 54, color: 'grape' }]} />
          </Group>
        </Paper>
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="md" mb="xl">
        <Paper p="md" radius="lg" className="dashboard-card">
          <Text size="lg" fw={600} mb="md">
            Revenue vs Expenses
          </Text>
          <CompositeChart
            h={280}
            data={[
              { month: 'Jan', revenue: 4000, expenses: 2400 },
              { month: 'Feb', revenue: 3000, expenses: 1398 },
              { month: 'Mar', revenue: 5000, expenses: 3200 },
              { month: 'Apr', revenue: 4500, expenses: 2800 },
              { month: 'May', revenue: 6000, expenses: 3500 },
              { month: 'Jun', revenue: 5500, expenses: 3200 }
            ]}
            dataKey="month"
            series={[
              { name: 'revenue', color: 'primary.5', type: 'bar' },
              { name: 'expenses', color: 'red.5', type: 'line' }
            ]}
            gridAxis="xy"
          />
        </Paper>

        <Paper p="md" radius="lg" className="dashboard-card">
          <Text size="lg" fw={600} mb="md">
            Performance Metrics
          </Text>
          <Box>
            {[
              { label: 'CPU Usage', value: 67, color: 'primary' },
              { label: 'Memory', value: 52, color: 'blue' },
              { label: 'Disk', value: 34, color: 'grape' },
              { label: 'Network', value: 78, color: 'teal' }
            ].map(metric => (
              <Box key={metric.label} mb="md">
                <Group justify="space-between" mb="xs">
                  <Text size="sm">{metric.label}</Text>
                  <Text size="sm" fw={500}>
                    {metric.value}%
                  </Text>
                </Group>
                <Progress value={metric.value} color={metric.color} size="lg" radius="md" />
              </Box>
            ))}
          </Box>
        </Paper>
      </SimpleGrid>

      <Paper p="md" radius="lg" className="dashboard-card">
        <Text size="lg" fw={600} mb="md">
          Weekly Overview
        </Text>
        <AreaChart
          h={300}
          data={[
            { day: 'Mon', visitors: 2400, orders: 120, revenue: 4000 },
            { day: 'Tue', visitors: 1398, orders: 98, revenue: 3000 },
            { day: 'Wed', visitors: 5200, orders: 180, revenue: 5200 },
            { day: 'Thu', visitors: 3908, orders: 145, revenue: 4800 },
            { day: 'Fri', visitors: 4800, orders: 220, revenue: 5800 },
            { day: 'Sat', visitors: 3800, orders: 170, revenue: 4500 },
            { day: 'Sun', visitors: 2800, orders: 110, revenue: 3200 }
          ]}
          dataKey="day"
          series={[
            { name: 'visitors', color: 'primary.5' },
            { name: 'orders', color: 'blue.5' }
          ]}
          curveType="monotone"
          gridAxis="xy"
        />
      </Paper>
    </Box>
  );
};

export default ChartBoxes2;
