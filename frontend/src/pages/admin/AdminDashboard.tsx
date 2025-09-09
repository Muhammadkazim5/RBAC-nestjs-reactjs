import React from 'react';
import { Card, Row, Col, Statistic, Typography, Space, Button } from 'antd';
import { 
  UserOutlined, 
  SafetyOutlined, 
  TeamOutlined, 
  DashboardOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <Title level={2}>Admin Dashboard</Title>
        <Text type="secondary" className="text-lg">
          Manage users, roles, and system settings
        </Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card 
            className="card-shadow cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/admin/users')}
          >
            <Statistic
              title="User Management"
              value="Manage Users"
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
            <Text type="secondary" className="text-sm">
              Create, edit, and manage user accounts
            </Text>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card 
            className="card-shadow cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/admin/roles')}
          >
            <Statistic
              title="Role Management"
              value="Manage Roles"
              prefix={<SafetyOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
            <Text type="secondary" className="text-sm">
              Create and manage user roles
            </Text>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow">
            <Statistic
              title="System Status"
              value="Online"
              prefix={<DashboardOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
            <Text type="secondary" className="text-sm">
              All systems operational
            </Text>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow">
            <Statistic
              title="Active Sessions"
              value="12"
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
            <Text type="secondary" className="text-sm">
              Users currently online
            </Text>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Quick Actions" className="card-shadow">
            <Space direction="vertical" size="middle" className="w-full">
              <Button 
                type="primary" 
                size="large" 
                icon={<UserOutlined />}
                onClick={() => navigate('/admin/users')}
                className="w-full justify-start"
              >
                Manage Users
              </Button>
              
              <Button 
                size="large" 
                icon={<SafetyOutlined />}
                onClick={() => navigate('/admin/roles')}
                className="w-full justify-start"
              >
                Manage Roles
              </Button>
            </Space>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="System Information" className="card-shadow">
            <Space direction="vertical" size="small" className="w-full">
              <div className="flex justify-between">
                <Text strong>Version:</Text>
                <Text>1.0.0</Text>
              </div>
              <div className="flex justify-between">
                <Text strong>Environment:</Text>
                <Text>Development</Text>
              </div>
              <div className="flex justify-between">
                <Text strong>Database:</Text>
                <Text>PostgreSQL</Text>
              </div>
              <div className="flex justify-between">
                <Text strong>Last Backup:</Text>
                <Text>2 hours ago</Text>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;
