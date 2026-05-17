import { useProducts } from '@/modules/products/hooks';
import { Box, Text, Title, Image, Paper, Badge, Group, Rating, SimpleGrid, NumberFormatter } from '@mantine/core';

const Products = () => {
  const { products } = useProducts();

  return (
    <Box>
      <Box mb="lg">
        <Group justify="space-between">
          <Box>
            <Title order={2} mb={4}>
              Products
            </Title>
            <Text c="dimmed" size="sm">
              Manage your product catalog.
            </Text>
          </Box>
        </Group>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
        {products &&
          products.map(product => (
            <Paper key={product.id} p="md" radius="lg" className="dashboard-card">
              <Box
                style={{
                  height: 160,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 'var(--mantine-spacing-md)'
                }}
              >
                <Image src={product.image} height={160} radius="md" />
              </Box>

              <Group justify="space-between" mb="xs">
                <Badge size="sm" variant="light" color="primary">
                  {product.category}
                </Badge>
                <Badge size="sm" color={product.stockCount > 0 ? 'teal' : 'red'} variant="light">
                  {product.stockCount > 0 ? `${product.stockCount} in stock` : 'Out of stock'}
                </Badge>
              </Group>

              <Text fw={600} mb="xs">
                {product.name}
              </Text>

              <Group gap="xs" mb="sm">
                <Group>
                  <Rating value={+product.rating} fractions={2} readOnly size="xs" />
                  <Text size="xs" c="dimmed">
                    {product.rating}
                  </Text>
                </Group>
              </Group>

              <Group justify="space-between" align="center">
                <Text size="lg" fw={700} c="primary">
                  <NumberFormatter prefix="$" value={product.price} thousandSeparator />
                </Text>
              </Group>
            </Paper>
          ))}
      </SimpleGrid>
    </Box>
  );
};

export default Products;
