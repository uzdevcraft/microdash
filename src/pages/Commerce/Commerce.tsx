import { Box, Text, Title, SimpleGrid, Paper, Table, Badge, Group } from '@mantine/core';
import { AreaChart } from '@mantine/charts';
import { StatCard } from '@/components/dashboard/StatCard';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { IconShoppingCart, IconPackage, IconTruckDelivery, IconEye, IconCoin, IconUsers } from '@tabler/icons-react';

const revenueData = [
  { date: 'Mon', online: 4000, inStore: 2400 },
  { date: 'Tue', online: 3000, inStore: 1398 },
  { date: 'Wed', online: 5000, inStore: 3200 },
  { date: 'Thu', online: 4500, inStore: 2800 },
  { date: 'Fri', online: 6000, inStore: 3500 },
  { date: 'Sat', online: 5500, inStore: 4200 },
  { date: 'Sun', online: 4800, inStore: 3100 }
];

const recentOrders = [
  { id: '#12345', customer: 'John Doe', product: 'MacBook Pro', amount: '$2,499', status: 'Delivered' },
  { id: '#12346', customer: 'Jane Smith', product: 'iPhone 15', amount: '$999', status: 'Processing' },
  { id: '#12347', customer: 'Bob Wilson', product: 'AirPods', amount: '$249', status: 'Shipped' },
  { id: '#12348', customer: 'Alice Brown', product: 'iPad Pro', amount: '$1,099', status: 'Pending' }
];

const Commerce = () => {
  return (
    <Box>
      <Box mb="xl">
        <Title order={2} mb={4}>
          Commerce
        </Title>
        <Text c="dimmed" size="sm">
          Overview of your e-commerce operations.
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md" mb="xl">
        <StatCard
          title="Total Orders"
          value="12,345"
          icon={<IconShoppingCart size={20} />}
          trend={{ value: 8.5, label: 'vs yesterday' }}
          color="primary"
        />
        <StatCard
          title="Products Sold"
          value="8,920"
          icon={<IconPackage size={20} />}
          trend={{ value: 12.3, label: 'vs yesterday' }}
          color="blue"
        />
        <StatCard
          title="In Transit"
          value="234"
          icon={<IconTruckDelivery size={20} />}
          trend={{ value: -2.1, label: 'vs yesterday' }}
          color="orange"
        />
        <StatCard
          title="Revenue"
          value="$89,432"
          icon={<IconCoin size={20} />}
          trend={{ value: 15.7, label: 'vs yesterday' }}
          color="teal"
        />
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="md" mb="xl">
        <ChartCard title="Revenue by Channel" subtitle="Online vs In-Store sales">
          <AreaChart
            h={280}
            data={revenueData}
            dataKey="date"
            series={[
              { name: 'online', color: 'primary.5' },
              { name: 'inStore', color: 'grape.5' }
            ]}
            curveType="monotone"
            gridAxis="xy"
          />
        </ChartCard>

        <Paper p="md" radius="lg" className="dashboard-card">
          <Text size="lg" fw={600} mb="md">
            Quick Stats
          </Text>
          <SimpleGrid cols={2} spacing="md">
            <Paper p="md" radius="md" withBorder>
              <Group gap="sm">
                <IconEye size={24} color="#0bc873" />
                <Box>
                  <Text size="lg" fw={700}>
                    45.2K
                  </Text>
                  <Text size="xs" c="dimmed">
                    Store Visits
                  </Text>
                </Box>
              </Group>
            </Paper>
            <Paper p="md" radius="md" withBorder>
              <Group gap="sm">
                <IconUsers size={24} color="#0bc873" />
                <Box>
                  <Text size="lg" fw={700}>
                    2,341
                  </Text>
                  <Text size="xs" c="dimmed">
                    New Customers
                  </Text>
                </Box>
              </Group>
            </Paper>
            <Paper p="md" radius="md" withBorder>
              <Group gap="sm">
                <IconPackage size={24} color="#0bc873" />
                <Box>
                  <Text size="lg" fw={700}>
                    156
                  </Text>
                  <Text size="xs" c="dimmed">
                    Low Stock Items
                  </Text>
                </Box>
              </Group>
            </Paper>
            <Paper p="md" radius="md" withBorder>
              <Group gap="sm">
                <IconTruckDelivery size={24} color="#0bc873" />
                <Box>
                  <Text size="lg" fw={700}>
                    98.5%
                  </Text>
                  <Text size="xs" c="dimmed">
                    Delivery Rate
                  </Text>
                </Box>
              </Group>
            </Paper>
          </SimpleGrid>
        </Paper>
      </SimpleGrid>

      <Paper p="md" radius="lg" className="dashboard-card">
        <Text size="lg" fw={600} mb="md">
          Recent Orders
        </Text>
        <Table striped={false}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Order ID</Table.Th>
              <Table.Th>Customer</Table.Th>
              <Table.Th>Product</Table.Th>
              <Table.Th>Amount</Table.Th>
              <Table.Th>Status</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {recentOrders.map(order => (
              <Table.Tr key={order.id}>
                <Table.Td fw={500}>{order.id}</Table.Td>
                <Table.Td>{order.customer}</Table.Td>
                <Table.Td>{order.product}</Table.Td>
                <Table.Td>{order.amount}</Table.Td>
                <Table.Td>
                  <Badge
                    color={
                      order.status === 'Delivered'
                        ? 'teal'
                        : order.status === 'Shipped'
                          ? 'blue'
                          : order.status === 'Processing'
                            ? 'yellow'
                            : 'gray'
                    }
                  >
                    {order.status}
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

export default Commerce;
