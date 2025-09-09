import React from 'react';
import { Card, Row, Col, Statistic, Typography, Tag, Space } from 'antd';
import { 
  UserOutlined, 
  SafetyOutlined, 
  TeamOutlined, 
  CheckCircleOutlined 
} from '@ant-design/icons';
import { useAuth } from '../hooks/useAuth';

const { Title, Text } = Typography;

const Dashboard: React.FC = () => {
  const { user, hasRole } = useAuth();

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

  return (
    <div className="space-y-6">
      <div>
        <Title level={2} className="mb-2">
          Welcome back, {user?.firstName}!
        </Title>
        <Text type="secondary" className="text-lg">
          Here's what's happening with your account today.
        </Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow">
            <Statistic
              title="Account Status"
              value={user?.isActive ? 'Active' : 'Inactive'}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ 
                color: user?.isActive ? '#52c41a' : '#ff4d4f' 
              }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow">
            <Statistic
              title="User ID"
              value={user?.id}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow">
            <Statistic
              title="Roles"
              value={user?.roles?.length || 0}
              prefix={<SafetyOutlined />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow">
            <Statistic
              title="Member Since"
              value={user?.createdAt ? new Date(user.createdAt).getFullYear() : 'N/A'}
              prefix={<TeamOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Account Information" className="card-shadow">
            <Space direction="vertical" size="middle" className="w-full">
              <div>
                <Text strong>Full Name:</Text>
                <br />
                <Text>{user?.firstName} {user?.lastName}</Text>
              </div>
              
              <div>
                <Text strong>Email:</Text>
                <br />
                <Text copyable>{user?.email}</Text>
              </div>
              
              <div>
                <Text strong>Roles:</Text>
                <br />
                <Space wrap>
                  {user?.roles?.map((role) => (
                    <Tag 
                      key={role.id} 
                      color={getRoleColor(role.name)}
                      className="capitalize"
                    >
                      {role.name}
                    </Tag>
                  ))}
                </Space>
              </div>
            </Space>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Quick Actions" className="card-shadow">
            <Space direction="vertical" size="middle" className="w-full">
              <Text type="secondary">
                Based on your role permissions, you can:
              </Text>
              
              <ul className="list-disc list-inside space-y-2">
                <li>View and edit your profile</li>
                <li>Update your account settings</li>
                {hasRole('moderator') && (
                  <li>View user information</li>
                )}
                {hasRole('admin') && (
                  <>
                    <li>Manage all users</li>
                    <li>Create and manage roles</li>
                    <li>Assign roles to users</li>
                  </>
                )}
              </ul>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
