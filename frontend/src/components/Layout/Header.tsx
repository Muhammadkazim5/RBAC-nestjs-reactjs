import React from 'react';
import { Layout, Dropdown, Avatar, Button, Space, Typography, Tag } from 'antd';
import { UserOutlined, LogoutOutlined, SettingOutlined } from '@ant-design/icons';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

const Header: React.FC = () => {
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleProfile = () => {
    navigate('/profile');
  };

  const handleSettings = () => {
    navigate('/settings');
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'red';
      case 'moderator':
        return 'orange';
      case 'user':
        return 'blue';
      default:
        return 'default';
    }
  };

  const menuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: handleProfile,
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
      onClick: handleSettings,
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  return (
    <AntHeader className="bg-blue-600 px-6 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-white text-xl font-bold m-0">
          Role-Based Auth System
        </h1>
        {hasRole('admin') && (
          <Button 
            type="link" 
            className="text-white hover:text-blue-200"
            onClick={() => navigate('/admin')}
          >
            Admin Panel
          </Button>
        )}
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex flex-col items-end">
          <Text className="text-white">
            Welcome, {user?.firstName} {user?.lastName}
          </Text>
          <Space size="small">
            {user?.roles?.map((role) => (
              <Tag 
                key={role.id} 
                color={getRoleColor(role.name)}
                className="text-xs"
              >
                {role.name.toUpperCase()}
              </Tag>
            ))}
          </Space>
        </div>
        
        <Dropdown
          menu={{ items: menuItems }}
          placement="bottomRight"
          arrow
        >
          <Avatar 
            icon={<UserOutlined />} 
            className="cursor-pointer hover:opacity-80"
          />
        </Dropdown>
      </div>
    </AntHeader>
  );
};

export default Header;
