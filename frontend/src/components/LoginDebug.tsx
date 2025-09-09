import React, { useState } from 'react';
import { Button, Card, Typography, Space, message } from 'antd';
import { apiService } from '../services/api';

const { Title, Text } = Typography;

const LoginDebug: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const testLogin = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      console.log('Testing login with test user...');
      const response = await apiService.login({
        email: 'test@example.com',
        password: 'password123'
      });
      
      console.log('Login successful:', response);
      setResult({ success: true, data: response });
      message.success('Login test successful!');
    } catch (error: any) {
      console.error('Login test failed:', error);
      setResult({ 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status
      });
      message.error('Login test failed!');
    } finally {
      setLoading(false);
    }
  };

  const testRegister = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      console.log('Testing registration...');
      const response = await apiService.register({
        email: `test${Date.now()}@example.com`,
        password: 'password123',
        firstName: 'Test',
        lastName: 'User'
      });
      
      console.log('Registration successful:', response);
      setResult({ success: true, data: response });
      message.success('Registration test successful!');
    } catch (error: any) {
      console.error('Registration test failed:', error);
      setResult({ 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status
      });
      message.error('Registration test failed!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card style={{ margin: '20px', maxWidth: '800px' }}>
      <Title level={3}>API Debug Panel</Title>
      <Text type="secondary">
        Test the authentication API endpoints directly
      </Text>
      
      <Space style={{ marginTop: '20px' }}>
        <Button 
          type="primary" 
          onClick={testLogin} 
          loading={loading}
        >
          Test Login (test@example.com)
        </Button>
        
        <Button 
          onClick={testRegister} 
          loading={loading}
        >
          Test Registration
        </Button>
      </Space>

      {result && (
        <Card style={{ marginTop: '20px' }}>
          <Title level={4}>
            {result.success ? '✅ Success' : '❌ Error'}
          </Title>
          
          {result.status && (
            <Text>Status: {result.status}</Text>
          )}
          
          <pre style={{ 
            background: '#f5f5f5', 
            padding: '10px', 
            borderRadius: '4px',
            marginTop: '10px',
            overflow: 'auto',
            maxHeight: '300px'
          }}>
            {JSON.stringify(result.success ? result.data : result.error, null, 2)}
          </pre>
        </Card>
      )}
    </Card>
  );
};

export default LoginDebug;
