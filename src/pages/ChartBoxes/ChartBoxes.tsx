import { Box, Text, Title, SimpleGrid, Paper, Group, ThemeIcon } from '@mantine/core';
import { AreaChart, BarChart, DonutChart } from '@mantine/charts';
import {
  IconTrendingUp,
  IconTrendingDown,
  IconUsers,
  IconShoppingCart,
  IconCurrencyDollar,
  IconActivity
} from '@tabler/icons-react';

const miniChartData = [
  { x: 0, y: 10 },
  { x: 1, y: 20 },
  { x: 2, y: 40 },
  { x: 3, y: 30 },
  { x: 4, y: 45 },
  { x: 5, y: 35 },
  { x: 6, y: 55 },
  { x: 7, y: 40 }
];

const ChartBoxes = () => {
  return (
    <Box>
      <Box mb="xl">
        <Title order={2} mb={4}>
          Chart Boxes
        </Title>
        <Text c="dimmed" size="sm">
          Compact chart widgets for dashboards.
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md" mb="xl">
        <Paper p="lg" radius="lg" className="dashboard-card">
          <Group justify="space-between" align="flex-start">
            <Box>
              <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                Revenue
              </Text>
              <Text size="xl" fw={700}>
                $12,426
              </Text>
              <Group gap={4}>
                <IconTrendingUp size={14} color="#0bc873" />
                <Text size="xs" c="teal">
                  +12.5%
                </Text>
              </Group>
            </Box>
            <ThemeIcon size="lg" radius="md" variant="light" color="primary">
              <IconCurrencyDollar size={20} />
            </ThemeIcon>
          </Group>
          <AreaChart
            h={40}
            data={miniChartData}
            dataKey="x"
            series={[{ name: 'y', color: 'primary.5' }]}
            withXAxis={false}
            withYAxis={false}
            gridAxis="none"
            mt="md"
          />
        </Paper>

        <Paper p="lg" radius="lg" className="dashboard-card">
          <Group justify="space-between" align="flex-start">
            <Box>
              <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                Users
              </Text>
              <Text size="xl" fw={700}>
                8,549
              </Text>
              <Group gap={4}>
                <IconTrendingUp size={14} color="#0bc873" />
                <Text size="xs" c="teal">
                  +8.2%
                </Text>
              </Group>
            </Box>
            <ThemeIcon size="lg" radius="md" variant="light" color="blue">
              <IconUsers size={20} />
            </ThemeIcon>
          </Group>
          <AreaChart
            h={40}
            data={[
              { x: 0, y: 20 },
              { x: 1, y: 30 },
              { x: 2, y: 25 },
              { x: 3, y: 40 },
              { x: 4, y: 35 },
              { x: 5, y: 45 },
              { x: 6, y: 40 },
              { x: 7, y: 55 }
            ]}
            dataKey="x"
            series={[{ name: 'y', color: 'blue.5' }]}
            withXAxis={false}
            withYAxis={false}
            gridAxis="none"
            mt="md"
          />
        </Paper>

        <Paper p="lg" radius="lg" className="dashboard-card">
          <Group justify="space-between" align="flex-start">
            <Box>
              <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                Orders
              </Text>
              <Text size="xl" fw={700}>
                1,234
              </Text>
              <Group gap={4}>
                <IconTrendingDown size={14} color="#fa5252" />
                <Text size="xs" c="red">
                  -2.4%
                </Text>
              </Group>
            </Box>
            <ThemeIcon size="lg" radius="md" variant="light" color="grape">
              <IconShoppingCart size={20} />
            </ThemeIcon>
          </Group>
          <AreaChart
            h={40}
            data={[
              { x: 0, y: 50 },
              { x: 1, y: 45 },
              { x: 2, y: 55 },
              { x: 3, y: 40 },
              { x: 4, y: 45 },
              { x: 5, y: 35 },
              { x: 6, y: 40 },
              { x: 7, y: 30 }
            ]}
            dataKey="x"
            series={[{ name: 'y', color: 'grape.5' }]}
            withXAxis={false}
            withYAxis={false}
            gridAxis="none"
            mt="md"
          />
        </Paper>

        <Paper p="lg" radius="lg" className="dashboard-card">
          <Group justify="space-between" align="flex-start">
            <Box>
              <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                Activity
              </Text>
              <Text size="xl" fw={700}>
                92.4%
              </Text>
              <Group gap={4}>
                <IconTrendingUp size={14} color="#0bc873" />
                <Text size="xs" c="teal">
                  +5.1%
                </Text>
              </Group>
            </Box>
            <ThemeIcon size="lg" radius="md" variant="light" color="teal">
              <IconActivity size={20} />
            </ThemeIcon>
          </Group>
          <AreaChart
            h={40}
            data={[
              { x: 0, y: 30 },
              { x: 1, y: 40 },
              { x: 2, y: 45 },
              { x: 3, y: 50 },
              { x: 4, y: 55 },
              { x: 5, y: 60 },
              { x: 6, y: 58 },
              { x: 7, y: 65 }
            ]}
            dataKey="x"
            series={[{ name: 'y', color: 'teal.5' }]}
            withXAxis={false}
            withYAxis={false}
            gridAxis="none"
            mt="md"
          />
        </Paper>
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="md">
        <Paper p="md" radius="lg" className="dashboard-card">
          <Text size="sm" fw={600} mb="sm">
            Weekly Sales
          </Text>
          <BarChart
            h={180}
            data={[
              { day: 'Mon', value: 120 },
              { day: 'Tue', value: 180 },
              { day: 'Wed', value: 150 },
              { day: 'Thu', value: 220 },
              { day: 'Fri', value: 280 },
              { day: 'Sat', value: 190 },
              { day: 'Sun', value: 140 }
            ]}
            dataKey="day"
            series={[{ name: 'value', color: 'primary.5' }]}
            gridAxis="none"
          />
        </Paper>

        <Paper p="md" radius="lg" className="dashboard-card">
          <Text size="sm" fw={600} mb="sm">
            Traffic Sources
          </Text>
          <Box style={{ display: 'flex', justifyContent: 'center' }}>
            <DonutChart
              data={[
                { name: 'Direct', value: 40, color: 'primary.5' },
                { name: 'Search', value: 30, color: 'blue.5' },
                { name: 'Social', value: 20, color: 'grape.5' },
                { name: 'Other', value: 10, color: 'gray.5' }
              ]}
              size={140}
              thickness={20}
            />
          </Box>
        </Paper>

        <Paper p="md" radius="lg" className="dashboard-card">
          <Text size="sm" fw={600} mb="sm">
            Revenue Trend
          </Text>
          <AreaChart
            h={180}
            data={[
              { month: 'Jan', value: 400 },
              { month: 'Feb', value: 600 },
              { month: 'Mar', value: 550 },
              { month: 'Apr', value: 800 },
              { month: 'May', value: 750 },
              { month: 'Jun', value: 900 }
            ]}
            dataKey="month"
            series={[{ name: 'value', color: 'primary.5' }]}
            curveType="monotone"
            gridAxis="none"
          />
        </Paper>
      </SimpleGrid>
    </Box>
  );
};

export default ChartBoxes;
