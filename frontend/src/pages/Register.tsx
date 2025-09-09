import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, Typography, message, Divider, Select } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, TeamOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { apiService } from '../services/api';
import type { RegisterRequest, Role } from '../types/auth';

const { Title, Text } = Typography;

const Register: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [roles, setRoles] = useState<Role[]>([]);
  const [rolesLoading, setRolesLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRoles = async () => {
      setRolesLoading(true);
      try {
        console.log('Fetching roles from public endpoint...');
        const rolesData = await apiService.getRolesPublic();
        console.log('Roles fetched successfully:', rolesData);
        setRoles(rolesData);
      } catch (error) {
        console.error('Failed to fetch roles:', error);
        message.error('Failed to load roles');
      } finally {
        setRolesLoading(false);
      }
    };

    fetchRoles();
  }, []);

  const onFinish = async (values: RegisterRequest) => {
    setLoading(true);
    try {
      console.log('Registration data being sent:', values);
      const userData = await register(values);
      console.log('Registration successful, user data:', userData);
      message.success('Registration successful!');
      
      // Small delay to ensure state is updated
      setTimeout(() => {
        // Redirect based on user role (new users get USER role by default)
        if (userData?.roles?.some((role) => role.name === 'admin')) {
          console.log('Redirecting to admin dashboard');
          navigate('/admin', { replace: true });
        } else {
          console.log('Redirecting to dashboard');
          navigate('/dashboard', { replace: true });
        }
      }, 100);
    } catch (error: unknown) {
      console.error('Registration error:', error);
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Registration failed'
        : 'Registration failed';
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <div className="text-center mb-6">
          <Title level={2} className="text-gradient mb-2">
            Create Account
          </Title>
          <Text type="secondary">
            Join us today and get started
          </Text>
        </div>

        <Form
          name="register"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="firstName"
            rules={[
              { required: true, message: 'Please input your first name!' },
              { min: 2, message: 'First name must be at least 2 characters!' },
            ]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="First Name"
            />
          </Form.Item>

          <Form.Item
            name="lastName"
            rules={[
              { required: true, message: 'Please input your last name!' },
              { min: 2, message: 'Last name must be at least 2 characters!' },
            ]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="Last Name"
            />
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email!' },
            ]}
          >
            <Input
              prefix={<MailOutlined className="text-gray-400" />}
              placeholder="Email"
            />
          </Form.Item>

          <Form.Item
            name="roleIds"
            label="Select Role"
            rules={[
              { required: true, message: 'Please select a role!' },
            ]}
          >
            <Select
              mode="multiple"
              placeholder="Choose your role(s)"
              loading={rolesLoading}
              prefix={<TeamOutlined className="text-gray-400" />}
              options={roles.map(role => ({
                value: role.id,
                label: `${role.name.charAt(0).toUpperCase() + role.name.slice(1)}${role.description ? ` - ${role.description}` : ''}`,
              }))}
              className="w-full"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: 'Please input your password!' },
              { min: 6, message: 'Password must be at least 6 characters!' },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="Password"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords do not match!'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="Confirm Password"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full h-12 text-lg font-semibold"
            >
              Create Account
            </Button>
          </Form.Item>
        </Form>

        <Divider>
          <Text type="secondary">Already have an account?</Text>
        </Divider>

        <div className="text-center">
          <Link to="/login">
            <Button type="link" className="text-blue-600 font-semibold">
              Sign in instead
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default Register;
