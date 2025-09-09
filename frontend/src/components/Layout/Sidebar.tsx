import React from 'react';
import { Layout, Menu } from 'antd';
import { 
  DashboardOutlined, 
  UserOutlined, 
  TeamOutlined, 
  SafetyOutlined,
  SettingOutlined 
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const { Sider } = Layout;

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { hasRole } = useAuth();

  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/profile',
      icon: <UserOutlined />,
      label: 'My Profile',
    },
    ...(hasRole('admin') || hasRole('moderator') ? [
      {
        key: 'admin',
        icon: <TeamOutlined />,
        label: 'User Management',
        children: [
          {
            key: '/admin/users',
            label: 'Users',
          },
          ...(hasRole('admin') ? [
            {
              key: '/admin/roles',
              label: 'Roles',
            },
          ] : []),
        ],
      },
    ] : []),
    {
      key: '/settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    if (key.startsWith('/')) {
      navigate(key);
    }
  };

  return (
    <Sider 
      width={250} 
      className="bg-white shadow-lg"
      breakpoint="lg"
      collapsedWidth="0"
    >
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Navigation
        </h2>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
          className="border-0"
        />
      </div>
    </Sider>
  );
};

export default Sidebar;
