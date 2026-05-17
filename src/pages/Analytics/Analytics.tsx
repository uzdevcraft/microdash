import { AreaChart } from '@mantine/charts';
import { StatCard } from '@/components/dashboard/StatCard';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { IconArrowUpRight, IconArrowDownRight } from '@tabler/icons-react';
import { IconEye, IconClick, IconClock, IconUsers } from '@tabler/icons-react';
import { Box, Text, Title, SimpleGrid, Paper, Table, Badge, Group, Progress } from '@mantine/core';

const visitorData = [
  { date: 'Mon', visitors: 2400, pageViews: 4000 },
  { date: 'Tue', visitors: 1398, pageViews: 3000 },
  { date: 'Wed', visitors: 9800, pageViews: 5200 },
  { date: 'Thu', visitors: 3908, pageViews: 4800 },
  { date: 'Fri', visitors: 4800, pageViews: 5100 },
  { date: 'Sat', visitors: 3800, pageViews: 4300 },
  { date: 'Sun', visitors: 4300, pageViews: 4600 }
];

const trafficSources = [
  { source: 'Google', visitors: 4500, percentage: 45 },
  { source: 'Direct', visitors: 2300, percentage: 23 },
  { source: 'Social', visitors: 1800, percentage: 18 },
  { source: 'Referral', visitors: 1400, percentage: 14 }
];

const topPages = [
  { page: '/home', views: 12400, bounceRate: 32 },
  { page: '/products', views: 8600, bounceRate: 41 },
  { page: '/about', views: 4200, bounceRate: 28 },
  { page: '/contact', views: 3100, bounceRate: 22 }
];

const Analytics = () => {
  return (
    <Box>
      <Box mb="xl">
        <Title order={2} mb={4}>
          Analytics
        </Title>
        <Text c="dimmed" size="sm">
          Track your website performance and user behavior.
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md" mb="xl">
        <StatCard
          title="Page Views"
          value="128,430"
          icon={<IconEye size={20} />}
          trend={{ value: 15.3, label: 'vs last week' }}
          color="primary"
        />
        <StatCard
          title="Unique Visitors"
          value="32,150"
          icon={<IconUsers size={20} />}
          trend={{ value: 8.7, label: 'vs last week' }}
          color="blue"
        />
        <StatCard
          title="Click Rate"
          value="3.24%"
          icon={<IconClick size={20} />}
          trend={{ value: -1.2, label: 'vs last week' }}
          color="grape"
        />
        <StatCard
          title="Avg. Duration"
          value="4m 32s"
          icon={<IconClock size={20} />}
          trend={{ value: 12.1, label: 'vs last week' }}
          color="teal"
        />
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="md" mb="xl">
        <ChartCard title="Visitors & Page Views" subtitle="Weekly overview">
          <AreaChart
            h={280}
            data={visitorData}
            dataKey="date"
            series={[
              { name: 'visitors', color: 'primary.5' },
              { name: 'pageViews', color: 'blue.5' }
            ]}
            curveType="monotone"
            gridAxis="xy"
          />
        </ChartCard>

        <ChartCard title="Traffic Sources" subtitle="Where your visitors come from">
          <Table striped={false}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Source</Table.Th>
                <Table.Th>Visitors</Table.Th>
                <Table.Th>Share</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {trafficSources.map(source => (
                <Table.Tr key={source.source}>
                  <Table.Td fw={500}>{source.source}</Table.Td>
                  <Table.Td>{source.visitors.toLocaleString()}</Table.Td>
                  <Table.Td>
                    <Group gap="xs">
                      <Progress value={source.percentage} size="sm" w={80} color="primary" />
                      <Text size="sm">{source.percentage}%</Text>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </ChartCard>
      </SimpleGrid>

      <Paper p="md" radius="lg" className="dashboard-card">
        <Text size="lg" fw={600} mb="md">
          Top Pages
        </Text>
        <Table striped={false}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Page</Table.Th>
              <Table.Th>Views</Table.Th>
              <Table.Th>Bounce Rate</Table.Th>
              <Table.Th>Trend</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {topPages.map(page => (
              <Table.Tr key={page.page}>
                <Table.Td fw={500}>{page.page}</Table.Td>
                <Table.Td>{page.views.toLocaleString()}</Table.Td>
                <Table.Td>
                  <Badge color={page.bounceRate < 30 ? 'teal' : page.bounceRate < 40 ? 'yellow' : 'red'}>
                    {page.bounceRate}%
                  </Badge>
                </Table.Td>
                <Table.Td>
                  {page.bounceRate < 35 ? (
                    <Group gap={4} c="teal">
                      <IconArrowUpRight size={16} />
                      <Text size="sm">Good</Text>
                    </Group>
                  ) : (
                    <Group gap={4} c="red">
                      <IconArrowDownRight size={16} />
                      <Text size="sm">Improve</Text>
                    </Group>
                  )}
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>
    </Box>
  );
};

export default Analytics;
