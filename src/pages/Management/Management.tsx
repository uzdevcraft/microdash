import {
  Box,
  Text,
  Title,
  SimpleGrid,
  Paper,
  Table,
  Badge,
  Group,
  ActionIcon,
  Avatar,
  Button,
  Menu
} from '@mantine/core';
import { IconDots, IconEdit, IconTrash, IconEye, IconPlus, IconSearch } from '@tabler/icons-react';
import { TextInput } from '@mantine/core';

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Active' },
  { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'Viewer', status: 'Inactive' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Editor', status: 'Active' },
  { id: 5, name: 'Charlie Davis', email: 'charlie@example.com', role: 'Admin', status: 'Active' }
];

const Management = () => {
  return (
    <Box>
      <Box mb="xl">
        <Title order={2} mb={4}>
          Management
        </Title>
        <Text c="dimmed" size="sm">
          Manage users, roles, and permissions.
        </Text>
      </Box>

      <Paper p="md" radius="lg" className="dashboard-card">
        <Group justify="space-between" mb="md">
          <TextInput placeholder="Search users..." leftSection={<IconSearch size={16} />} w={300} />
          <Button leftSection={<IconPlus size={16} />} color="primary">
            Add User
          </Button>
        </Group>

        <Table striped={false} highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>User</Table.Th>
              <Table.Th>Email</Table.Th>
              <Table.Th>Role</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {users.map(user => (
              <Table.Tr key={user.id}>
                <Table.Td>
                  <Group gap="sm">
                    <Avatar size="sm" radius="xl" color="primary">
                      {user.name.charAt(0)}
                    </Avatar>
                    <Text fw={500}>{user.name}</Text>
                  </Group>
                </Table.Td>
                <Table.Td>{user.email}</Table.Td>
                <Table.Td>
                  <Badge color={user.role === 'Admin' ? 'primary' : user.role === 'Editor' ? 'blue' : 'gray'}>
                    {user.role}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Badge color={user.status === 'Active' ? 'teal' : 'red'} variant="light">
                    {user.status}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Menu shadow="md" width={150} position="bottom-end">
                    <Menu.Target>
                      <ActionIcon variant="subtle" size="sm">
                        <IconDots size={16} />
                      </ActionIcon>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item leftSection={<IconEye size={14} />}>View</Menu.Item>
                      <Menu.Item leftSection={<IconEdit size={14} />}>Edit</Menu.Item>
                      <Menu.Item leftSection={<IconTrash size={14} />} color="red">
                        Delete
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>
    </Box>
  );
};

export default Management;
