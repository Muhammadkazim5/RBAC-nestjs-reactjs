import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  Button, 
  Typography, 
  message, 
  Space, 
  Tag,
  Divider,
  Row,
  Col
} from 'antd';
import { UserOutlined, MailOutlined, SaveOutlined } from '@ant-design/icons';
import { useAuth } from '../hooks/useAuth';
import { apiService } from '../services/api';
import type { UpdateUserRequest } from '../types/auth';

const { Title, Text } = Typography;

const Profile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      });
    }
  }, [user, form]);

  const onFinish = async (values: UpdateUserRequest) => {
    setLoading(true);
    try {
      const updatedUser = await apiService.updateProfile(values);
      updateUser(updatedUser);
      message.success('Profile updated successfully!');
    } catch (error: any) {
      message.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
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

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <Title level={2}>My Profile</Title>
        <Text type="secondary">
          Manage your account information and preferences
        </Text>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card title="Personal Information" className="card-shadow">
            <Form
              form={form}
              name="profile"
              onFinish={onFinish}
              layout="vertical"
              size="large"
            >
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[
                  { required: true, message: 'Please input your first name!' },
                  { min: 2, message: 'First name must be at least 2 characters!' },
                ]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="First Name"
                />
              </Form.Item>

              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[
                  { required: true, message: 'Please input your last name!' },
                  { min: 2, message: 'Last name must be at least 2 characters!' },
                ]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="Last Name"
                />
              </Form.Item>

              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: 'Please input your email!' },
                  { type: 'email', message: 'Please enter a valid email!' },
                ]}
              >
                <Input
                  prefix={<MailOutlined />}
                  placeholder="Email"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  icon={<SaveOutlined />}
                  size="large"
                >
                  Update Profile
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Account Details" className="card-shadow">
            <Space direction="vertical" size="middle" className="w-full">
              <div>
                <Text strong>User ID:</Text>
                <br />
                <Text copyable>{user.id}</Text>
              </div>

              <div>
                <Text strong>Account Status:</Text>
                <br />
                <Tag color={user.isActive ? 'green' : 'red'}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </Tag>
              </div>

              <div>
                <Text strong>Roles:</Text>
                <br />
                <Space wrap>
                  {user.roles?.map((role) => (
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

              <Divider />

              <div>
                <Text strong>Member Since:</Text>
                <br />
                <Text>
                  {new Date(user.createdAt).toLocaleDateString()}
                </Text>
              </div>

              <div>
                <Text strong>Last Updated:</Text>
                <br />
                <Text>
                  {new Date(user.updatedAt).toLocaleDateString()}
                </Text>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Profile;
