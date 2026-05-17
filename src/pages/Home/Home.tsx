import { SimpleGrid, Box, Text, Title } from '@mantine/core';
import { AreaChart, BarChart, DonutChart } from '@mantine/charts';
import { IconUsers, IconShoppingCart, IconCurrencyDollar, IconTrendingUp } from '@tabler/icons-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { RecentActivity } from '@/components/dashboard/RecentActivity';

const revenueData = [
  { month: 'Jan', revenue: 4000 },
  { month: 'Feb', revenue: 3000 },
  { month: 'Mar', revenue: 5000 },
  { month: 'Apr', revenue: 4500 },
  { month: 'May', revenue: 6000 },
  { month: 'Jun', revenue: 5500 }
];

const salesData = [
  { month: 'Jan', sales: 120 },
  { month: 'Feb', sales: 98 },
  { month: 'Mar', sales: 150 },
  { month: 'Apr', sales: 130 },
  { month: 'May', sales: 180 },
  { month: 'Jun', sales: 165 }
];

const categoryData = [
  { name: 'Electronics', value: 35, color: 'primary.5' },
  { name: 'Clothing', value: 25, color: 'blue.5' },
  { name: 'Food', value: 20, color: 'grape.5' },
  { name: 'Other', value: 20, color: 'orange.5' }
];

const Home = () => {
  return (
    <Box>
      <Box mb="xl">
        <Title order={2} mb={4}>
          Dashboard
        </Title>
        <Text c="dimmed" size="sm">
          Welcome back! Here's what's happening with your business.
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md" mb="xl">
        <StatCard
          title="Total Revenue"
          value="$45,231"
          icon={<IconCurrencyDollar size={20} />}
          trend={{ value: 12.5, label: 'from last month' }}
          color="primary"
        />
        <StatCard
          title="Total Orders"
          value="1,234"
          icon={<IconShoppingCart size={20} />}
          trend={{ value: 8.2, label: 'from last month' }}
          color="blue"
        />
        <StatCard
          title="Active Users"
          value="5,678"
          icon={<IconUsers size={20} />}
          trend={{ value: -2.4, label: 'from last month' }}
          color="grape"
        />
        <StatCard
          title="Growth Rate"
          value="23.5%"
          icon={<IconTrendingUp size={20} />}
          trend={{ value: 5.1, label: 'from last month' }}
          color="teal"
        />
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="md" mb="xl">
        <ChartCard title="Revenue Overview" subtitle="Monthly revenue for 2024">
          <AreaChart
            h={250}
            data={revenueData}
            dataKey="month"
            series={[{ name: 'revenue', color: 'primary.5' }]}
            curveType="monotone"
            gridAxis="xy"
          />
        </ChartCard>

        <ChartCard title="Sales Performance" subtitle="Monthly sales count">
          <BarChart
            h={250}
            data={salesData}
            dataKey="month"
            series={[{ name: 'sales', color: 'primary.5' }]}
            gridAxis="y"
          />
        </ChartCard>
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="md">
        <ChartCard title="Sales by Category" subtitle="Product distribution">
          <Box style={{ display: 'flex', justifyContent: 'center' }}>
            <DonutChart data={categoryData} size={200} thickness={30} withLabels labelsType="percent" />
          </Box>
        </ChartCard>

        <Box style={{ gridColumn: 'span 1' }}>
          <RecentActivity />
        </Box>
      </SimpleGrid>
    </Box>
  );
};

export default Home;
