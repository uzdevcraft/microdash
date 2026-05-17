import { Box, Text, Title, SimpleGrid, Paper } from '@mantine/core';
import { BarChart, AreaChart, DonutChart, LineChart, RadarChart } from '@mantine/charts';
import { ChartCard } from '@/components/dashboard/ChartCard';

const barData = [
  { month: 'Jan', sales: 1200, returns: 120 },
  { month: 'Feb', sales: 1900, returns: 180 },
  { month: 'Mar', sales: 1500, returns: 100 },
  { month: 'Apr', sales: 2100, returns: 210 },
  { month: 'May', sales: 1800, returns: 150 },
  { month: 'Jun', sales: 2400, returns: 190 }
];

const areaData = [
  { date: 'Jan', desktop: 900, mobile: 400 },
  { date: 'Feb', desktop: 1200, mobile: 600 },
  { date: 'Mar', desktop: 1100, mobile: 700 },
  { date: 'Apr', desktop: 1500, mobile: 900 },
  { date: 'May', desktop: 1300, mobile: 800 },
  { date: 'Jun', desktop: 1800, mobile: 1100 }
];

const donutData = [
  { name: 'USA', value: 400, color: 'primary.5' },
  { name: 'UK', value: 300, color: 'blue.5' },
  { name: 'Germany', value: 200, color: 'grape.5' },
  { name: 'France', value: 150, color: 'orange.5' },
  { name: 'Other', value: 100, color: 'gray.5' }
];

const radarData = [
  { skill: 'Sales', value: 80 },
  { skill: 'Marketing', value: 65 },
  { skill: 'Support', value: 90 },
  { skill: 'Development', value: 75 },
  { skill: 'Design', value: 70 }
];

const Statistics = () => {
  return (
    <Box>
      <Box mb="xl">
        <Title order={2} mb={4}>
          Statistics
        </Title>
        <Text c="dimmed" size="sm">
          Detailed statistical analysis and visualizations.
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="md" mb="xl">
        <ChartCard title="Sales vs Returns" subtitle="Monthly comparison">
          <BarChart
            h={280}
            data={barData}
            dataKey="month"
            series={[
              { name: 'sales', color: 'primary.5' },
              { name: 'returns', color: 'red.5' }
            ]}
            gridAxis="y"
          />
        </ChartCard>

        <ChartCard title="Traffic by Device" subtitle="Desktop vs Mobile">
          <AreaChart
            h={280}
            data={areaData}
            dataKey="date"
            series={[
              { name: 'desktop', color: 'primary.5' },
              { name: 'mobile', color: 'grape.5' }
            ]}
            curveType="monotone"
            gridAxis="xy"
          />
        </ChartCard>
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="md">
        <ChartCard title="Sales by Region" subtitle="Geographic distribution">
          <Box style={{ display: 'flex', justifyContent: 'center' }}>
            <DonutChart data={donutData} size={200} thickness={30} withLabels labelsType="percent" />
          </Box>
        </ChartCard>

        <ChartCard title="Trend Analysis" subtitle="Year over year">
          <LineChart
            h={220}
            data={[
              { month: 'Jan', this_year: 2400, last_year: 1800 },
              { month: 'Feb', this_year: 1398, last_year: 1200 },
              { month: 'Mar', this_year: 3800, last_year: 2900 },
              { month: 'Apr', this_year: 2908, last_year: 2400 },
              { month: 'May', this_year: 4800, last_year: 3800 },
              { month: 'Jun', this_year: 3800, last_year: 3200 }
            ]}
            dataKey="month"
            series={[
              { name: 'this_year', color: 'primary.5' },
              { name: 'last_year', color: 'gray.5' }
            ]}
            curveType="monotone"
            gridAxis="xy"
          />
        </ChartCard>
      </SimpleGrid>
    </Box>
  );
};

export default Statistics;
