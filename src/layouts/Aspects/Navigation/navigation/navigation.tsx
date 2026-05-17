import {
  IconHome,
  IconDeviceAnalytics,
  IconShoppingCart,
  IconBuildingStore,
  IconUsers,
  IconChartLine,
  IconPackage,
  IconTrendingUp,
  IconEye,
  type TablerIcon
} from '@tabler/icons-react';

export interface INavItem {
  label: string;
  path: string;
  icon: TablerIcon;
}

export interface INavSection {
  title: string;
  items: INavItem[];
}

const sections: INavSection[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', path: '/', icon: IconHome },
      { label: 'Analytics', path: '/analitics', icon: IconDeviceAnalytics }
    ]
  },
  {
    title: 'Revenue',
    items: [
      { label: 'Sales', path: '/sales', icon: IconShoppingCart },
      { label: 'Commerce', path: '/commerce', icon: IconBuildingStore },
      { label: 'Products', path: '/products', icon: IconPackage }
    ]
  },
  {
    title: 'Insights',
    items: [
      { label: 'Statistics', path: '/statistics', icon: IconTrendingUp },
      { label: 'Charts', path: '/chart-boxes', icon: IconChartLine },
      { label: 'Charts Pro', path: '/chart-boxes-2', icon: IconChartLine },
      { label: 'Monitoring', path: '/monitoring', icon: IconEye }
    ]
  },
  {
    title: 'Workspace',
    items: [{ label: 'Management', path: '/management', icon: IconUsers }]
  }
];

export default sections;
