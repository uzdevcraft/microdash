import { BarChart } from '@mantine/charts';
import { StatCard } from '@/components/dashboard/StatCard';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { IconCurrencyDollar, IconReceipt, IconTrendingUp, IconPercentage } from '@tabler/icons-react';
import { Box, Text, Title, SimpleGrid, Paper, Table, Badge, Group, RingProgress } from '@mantine/core';

const salesData = [
  { month: 'Jan', sales: 18500 },
  { month: 'Feb', sales: 22400 },
  { month: 'Mar', sales: 19800 },
  { month: 'Apr', sales: 28000 },
  { month: 'May', sales: 32500 },
  { month: 'Jun', sales: 29800 }
];

const topProducts = [
  { name: 'MacBook Pro', sales: 245, revenue: '$612,500', growth: 12 },
  { name: 'iPhone 15 Pro', sales: 890, revenue: '$890,000', growth: 8 },
  { name: 'AirPods Pro', sales: 1240, revenue: '$310,000', growth: -3 },
  { name: 'iPad Air', sales: 156, revenue: '$93,600', growth: 15 }
];

const Sales = () => {
  return (
    <Box>
      <Box mb="xl">
        <Title order={2} mb={4}>
          Sales
        </Title>
        <Text c="dimmed" size="sm">
          Monitor your sales performance and revenue.
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md" mb="xl">
        <StatCard
          title="Total Sales"
          value="$156,432"
          icon={<IconCurrencyDollar size={20} />}
          trend={{ value: 18.2, label: 'vs last month' }}
          color="primary"
        />
        <StatCard
          title="Orders"
          value="2,431"
          icon={<IconReceipt size={20} />}
          trend={{ value: 5.3, label: 'vs last month' }}
          color="blue"
        />
        <StatCard
          title="Avg. Order Value"
          value="$64.35"
          icon={<IconTrendingUp size={20} />}
          trend={{ value: 2.1, label: 'vs last month' }}
          color="grape"
        />
        <StatCard
          title="Conversion Rate"
          value="3.42%"
          icon={<IconPercentage size={20} />}
          trend={{ value: -0.5, label: 'vs last month' }}
          color="orange"
        />
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="md" mb="xl">
        <ChartCard title="Monthly Sales" subtitle="Revenue trend over time">
          <BarChart
            h={280}
            data={salesData}
            dataKey="month"
            series={[{ name: 'sales', color: 'primary.5' }]}
            gridAxis="y"
          />
        </ChartCard>

        <ChartCard title="Sales Target" subtitle="Progress toward quarterly goal">
          <Group justify="center" py="xl">
            <RingProgress
              size={200}
              thickness={20}
              roundCaps
              sections={[{ value: 72, color: 'primary' }]}
              label={
                <Box ta="center">
                  <Text size="xl" fw={700}>
                    72%
                  </Text>
                  <Text size="xs" c="dimmed">
                    of $250k target
                  </Text>
                </Box>
              }
            />
          </Group>
        </ChartCard>
      </SimpleGrid>

      <Paper p="md" radius="lg" className="dashboard-card">
        <Text size="lg" fw={600} mb="md">
          Top Selling Products
        </Text>
        <Table striped={false}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Product</Table.Th>
              <Table.Th>Units Sold</Table.Th>
              <Table.Th>Revenue</Table.Th>
              <Table.Th>Growth</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {topProducts.map(product => (
              <Table.Tr key={product.name}>
                <Table.Td fw={500}>{product.name}</Table.Td>
                <Table.Td>{product.sales.toLocaleString()}</Table.Td>
                <Table.Td>{product.revenue}</Table.Td>
                <Table.Td>
                  <Badge color={product.growth >= 0 ? 'teal' : 'red'}>
                    {product.growth >= 0 ? '+' : ''}
                    {product.growth}%
                  </Badge>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>
    </Box>
  );
};

export default Sales;
